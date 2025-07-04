import React, { createContext, useState } from 'react';

// Mock data for builds
const initialBuildLogs = [
  {
    id: '1',
    title: 'Frost65 - Winter Edition',
    case: 'Frost65',
    pcb: 'Hiney H87a',
    plate: 'Aluminum',
    switches: 'Gateron Ink Black V2',
    keycaps: 'GMK Frost Witch',
    notes: 'Lubed switches, filmed, TX stabs',
    photos: [require('../../assets/icon.png')],
  },
  {
    id: '2',
    title: 'Portico68 - Daily Driver',
    case: 'Portico68',
    pcb: 'Portico68 PCB',
    plate: 'Polycarbonate',
    switches: 'Boba U4T',
    keycaps: 'ePBT Grand Tour',
    notes: 'Spring swapped, no films',
    photos: [require('../../assets/adaptive-icon.png')],
  },
];

export const BuildLogContext = createContext();

export function BuildLogProvider({ children }) {
  const [buildLogs, setBuildLogs] = useState(initialBuildLogs);

  // Add, edit, delete functions can be added here for MVP

  return (
    <BuildLogContext.Provider value={{ buildLogs, setBuildLogs }}>
      {children}
    </BuildLogContext.Provider>
  );
} 