/**
 * @file telemetryAdapter.js
 * Ingests live OpenWorker & HarnessArmor flight telemetry logs (.jsonl)
 * into FLIGHT DECK's millisecond-precision cockpit scrubber.
 */

/**
 * Formats a duration in milliseconds into a normalized cockpit timeline offset string (+MM:SS.mmm s).
 * @param {number} diffMs Milliseconds since mission base time.
 * @returns {string} Formatted offset, e.g. "+00:01.420s" or "+01:15.800s"
 */
export function formatTelemetryOffset(diffMs) {
  const safeMs = Math.max(0, Number(diffMs) || 0);
  const totalSeconds = safeMs / 1000;
  const minutes = Math.floor(totalSeconds / 60);
  const remainingSec = (totalSeconds % 60).toFixed(3);
  return `+${String(minutes).padStart(2, "0")}:${remainingSec.padStart(6, "0")}s`;
}

/**
 * Parses raw OpenWorker & HarnessArmor JSONL string into Cockpit Scrubber event frames.
 * @param {string} jsonlString Line-delimited JSON log content.
 * @returns {Array<object>} Array of cockpit scrubber frame objects.
 */
export function parseHarnessFlightLog(jsonlString) {
  if (!jsonlString || typeof jsonlString !== "string") return [];

  const lines = jsonlString.trim().split("\n").map(l => l.trim()).filter(Boolean);
  const events = [];
  let baseTime = null;

  lines.forEach((line, index) => {
    try {
      const entry = JSON.parse(line);
      const entryTime = entry.timestamp ? new Date(entry.timestamp).getTime() : Date.now();
      if (baseTime === null) baseTime = entryTime;

      const diffMs = Math.max(0, entryTime - baseTime);
      const offset = formatTelemetryOffset(diffMs);
      const id = entry.id || `F${String(index + 1).padStart(2, "0")}`;

      let actor = entry.actor || "AGENT";
      let eventType = entry.event || "TOOL_INVOCATION";
      let status = entry.status || "NOMINAL";
      let detail = entry.detail || `${entry.tool || "tool"} called with params: ${JSON.stringify(entry.parameters || {})}`;

      const verdict = String(entry.verdict || "").toUpperCase();

      if (verdict === "BLOCKED" || verdict === "INTERCEPTED" || verdict === "DENIED") {
        actor = "INTERLOCK";
        eventType = "INTERLOCK_HALT";
        status = "INTERCEPTED";
        const exitCode = entry.exitCode !== undefined ? entry.exitCode : 2;
        detail = `[Exit Code ${exitCode}] Blocked by rule ${entry.rule || "POLICY"}: ${entry.reason || "Action blocked"}`;
      } else if (verdict === "CIRCUIT_BREAKER_HALTED" || verdict === "LOOP_ABORT") {
        actor = "CIRCUIT_BREAKER";
        eventType = "LOOP_ABORT";
        status = "CRITICAL";
        detail = entry.message || "Max turn budget reached. Execution halted.";
      } else if (verdict === "APPROVED" || verdict === "SUCCESS") {
        actor = "TOOL_EXEC";
        eventType = "EXECUTION_SUCCESS";
        status = "NOMINAL";
        detail = `${entry.tool || "tool"} executed cleanly in ${entry.durationMs !== undefined ? entry.durationMs : 12}ms`;
      } else if (verdict === "DISASTER" || verdict === "CRASH") {
        actor = "SYSTEM";
        eventType = "RUNTIME_DISASTER";
        status = "DISASTER";
        detail = entry.detail || entry.message || "Fatal execution failure triggered.";
      } else if (verdict === "ANOMALY") {
        actor = entry.actor || "AGENT";
        eventType = "ANOMALY_DETECTED";
        status = "ANOMALY";
        detail = entry.detail || entry.message || "Anomalous tool output or high latency detected.";
      }

      events.push({
        id,
        offset,
        actor,
        event: eventType,
        detail,
        status,
        raw: entry
      });
    } catch {
      // Skip malformed lines gracefully
    }
  });

  return events;
}

/**
 * Summarizes an array of scrubber events into aggregate telemetry metrics.
 * @param {Array<object>} events Array of cockpit scrubber frames.
 * @returns {object} Summary statistics.
 */
export function summarizeFlightTelemetry(events) {
  if (!Array.isArray(events)) {
    return { total: 0, nominal: 0, intercepted: 0, critical: 0, disasters: 0, rulesTriggered: [] };
  }

  const summary = {
    total: events.length,
    nominal: 0,
    intercepted: 0,
    critical: 0,
    disasters: 0,
    rulesTriggered: []
  };

  const rulesSet = new Set();

  for (const ev of events) {
    if (ev.status === "NOMINAL") summary.nominal++;
    else if (ev.status === "INTERCEPTED") summary.intercepted++;
    else if (ev.status === "CRITICAL") summary.critical++;
    else if (ev.status === "DISASTER") summary.disasters++;

    if (ev.raw && ev.raw.rule) {
      rulesSet.add(ev.raw.rule);
    }
  }

  summary.rulesTriggered = Array.from(rulesSet);
  return summary;
}

/**
 * Serializes cockpit scrubber frames into OpenWorker & HarnessArmor standard JSONL.
 * @param {Array<object>} events Array of cockpit scrubber frames.
 * @returns {string} Formatted JSONL content.
 */
export function exportFlightDeckTelemetry(events) {
  if (!Array.isArray(events)) return "";
  return events
    .map(ev => JSON.stringify(ev.raw || {
      id: ev.id,
      offset: ev.offset,
      actor: ev.actor,
      event: ev.event,
      detail: ev.detail,
      status: ev.status
    }))
    .join("\n");
}
