import React from 'react';
import FlightDeckCockpit from './components/FlightDeck/FlightDeckCockpit';

export default function App() {
  return (
    <div style={{ width: '100vw', height: '100vh', overflow: 'hidden' }}>
      <FlightDeckCockpit />
    </div>
  );
}
