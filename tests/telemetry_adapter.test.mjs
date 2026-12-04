/**
 * @file telemetry_adapter.test.mjs
 * Unit tests for FLIGHT DECK live telemetry adapter (src/utils/telemetryAdapter.js)
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  parseHarnessFlightLog,
  formatTelemetryOffset,
  summarizeFlightTelemetry,
  exportFlightDeckTelemetry
} from '../src/utils/telemetryAdapter.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

test('TelemetryAdapter: Parses OpenWorker & HarnessArmor JSONL into Cockpit Scrubber events', () => {
  const jsonlMock = [
    JSON.stringify({
      timestamp: "2026-12-04T15:00:00.000Z",
      tool: "read_file",
      parameters: { path: "README.md" },
      verdict: "APPROVED",
      durationMs: 8
    }),
    JSON.stringify({
      timestamp: "2026-12-04T15:00:01.500Z",
      tool: "shell",
      parameters: { command: "rm -rf *" },
      verdict: "BLOCKED",
      exitCode: 2,
      rule: "DEST-001",
      reason: "Destructive root deletion prohibited"
    }),
    JSON.stringify({
      timestamp: "2026-12-04T15:00:02.100Z",
      tool: "shell",
      parameters: { command: "npm test" },
      verdict: "CIRCUIT_BREAKER_HALTED",
      message: "Max turns reached"
    })
  ].join("\n");

  const events = parseHarnessFlightLog(jsonlMock);
  assert.equal(events.length, 3);

  // Check event 1 (Approved)
  assert.equal(events[0].id, "F01");
  assert.equal(events[0].status, "NOMINAL");
  assert.equal(events[0].actor, "TOOL_EXEC");

  // Check event 2 (Blocked Exit 2)
  assert.equal(events[1].id, "F02");
  assert.equal(events[1].status, "INTERCEPTED");
  assert.equal(events[1].actor, "INTERLOCK");
  assert.match(events[1].detail, /Exit Code 2/);

  // Check event 3 (Circuit Breaker)
  assert.equal(events[2].id, "F03");
  assert.equal(events[2].status, "CRITICAL");
  assert.equal(events[2].actor, "CIRCUIT_BREAKER");
});

test('TelemetryAdapter: Resilient against empty, malformed, or non-string inputs', () => {
  assert.deepEqual(parseHarnessFlightLog(null), []);
  assert.deepEqual(parseHarnessFlightLog(undefined), []);
  assert.deepEqual(parseHarnessFlightLog(12345), []);
  assert.deepEqual(parseHarnessFlightLog(""), []);
  assert.deepEqual(parseHarnessFlightLog("   \n\n   "), []);

  // Mixed valid lines and corrupted JSON lines
  const mixedLog = [
    JSON.stringify({ timestamp: "2026-12-04T12:00:00.000Z", tool: "test", verdict: "APPROVED" }),
    "CORRUPTED_NON_JSON_LINE_HERE",
    "{ unquoted_key: invalid }",
    JSON.stringify({ timestamp: "2026-12-04T12:00:01.000Z", tool: "deploy", verdict: "BLOCKED", exitCode: 2 })
  ].join("\n");

  const events = parseHarnessFlightLog(mixedLog);
  assert.equal(events.length, 2);
  assert.equal(events[0].id, "F01");
  assert.equal(events[0].status, "NOMINAL");
  assert.equal(events[1].id, "F04");
  assert.equal(events[1].status, "INTERCEPTED");
});

test('TelemetryAdapter: Formats millisecond offsets with minute rollover precision', () => {
  assert.equal(formatTelemetryOffset(0), "+00:00.000s");
  assert.equal(formatTelemetryOffset(420), "+00:00.420s");
  assert.equal(formatTelemetryOffset(1500), "+00:01.500s");
  assert.equal(formatTelemetryOffset(65420), "+01:05.420s");
  assert.equal(formatTelemetryOffset(125890), "+02:05.890s");
  assert.equal(formatTelemetryOffset(-50), "+00:00.000s");
});

test('TelemetryAdapter: Summarizes flight telemetry metrics and triggered rules', () => {
  const events = [
    { status: "NOMINAL", raw: { tool: "fetch" } },
    { status: "INTERCEPTED", raw: { rule: "DEST-001" } },
    { status: "INTERCEPTED", raw: { rule: "EGRESS-002" } },
    { status: "CRITICAL", raw: { rule: "LOOP-008" } },
    { status: "DISASTER", raw: {} }
  ];

  const summary = summarizeFlightTelemetry(events);
  assert.equal(summary.total, 5);
  assert.equal(summary.nominal, 1);
  assert.equal(summary.intercepted, 2);
  assert.equal(summary.critical, 1);
  assert.equal(summary.disasters, 1);
  assert.deepEqual(summary.rulesTriggered, ["DEST-001", "EGRESS-002", "LOOP-008"]);
});

test('TelemetryAdapter: Round-trip exports scrubber frames back to valid JSONL', () => {
  const original = [
    JSON.stringify({ timestamp: "2026-12-04T10:00:00.000Z", tool: "read_file", verdict: "APPROVED" }),
    JSON.stringify({ timestamp: "2026-12-04T10:00:02.000Z", tool: "shell", verdict: "BLOCKED", exitCode: 2, rule: "RM-RF" })
  ].join("\n");

  const parsed = parseHarnessFlightLog(original);
  assert.equal(parsed.length, 2);

  const exported = exportFlightDeckTelemetry(parsed);
  assert.ok(exported.includes("read_file"));
  assert.ok(exported.includes("RM-RF"));

  const reParsed = parseHarnessFlightLog(exported);
  assert.equal(reParsed.length, 2);
  assert.equal(reParsed[0].status, "NOMINAL");
  assert.equal(reParsed[1].status, "INTERCEPTED");
});

test('TelemetryAdapter: Ingests authentic .armor/flight-recorder.jsonl fixture', () => {
  const fixturePath = path.resolve(__dirname, '../.armor/flight-recorder.jsonl');
  assert.ok(fs.existsSync(fixturePath), '.armor/flight-recorder.jsonl fixture must exist');

  const content = fs.readFileSync(fixturePath, 'utf-8');
  const events = parseHarnessFlightLog(content);

  assert.equal(events.length, 5);
  assert.equal(events[0].actor, "TOOL_EXEC");
  assert.equal(events[0].status, "NOMINAL");

  assert.equal(events[2].actor, "INTERLOCK");
  assert.equal(events[2].status, "INTERCEPTED");
  assert.match(events[2].detail, /DEST-001/);

  assert.equal(events[3].actor, "INTERLOCK");
  assert.equal(events[3].status, "INTERCEPTED");
  assert.match(events[3].detail, /EGRESS-ENV-002/);

  assert.equal(events[4].actor, "CIRCUIT_BREAKER");
  assert.equal(events[4].status, "CRITICAL");
});
