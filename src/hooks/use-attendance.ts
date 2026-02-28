
"use client"

import { useState, useEffect, useCallback } from 'react';

export type AttendanceStatus = 'Present' | 'Late' | 'Absent';

export interface Person {
  id: string;
  name: string;
  status: AttendanceStatus;
}

const STORAGE_KEY = 'punctual-pulse-roster';

export function useAttendance() {
  const [roster, setRoster] = useState<Person[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setRoster(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load roster", e);
      }
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(roster));
    }
  }, [roster, isLoaded]);

  const addPerson = useCallback((name: string) => {
    const newPerson: Person = {
      id: crypto.randomUUID(),
      name,
      status: 'Absent', // Default status
    };
    setRoster(prev => [...prev, newPerson]);
  }, []);

  const updatePersonName = useCallback((id: string, name: string) => {
    setRoster(prev => prev.map(p => p.id === id ? { ...p, name } : p));
  }, []);

  const updatePersonStatus = useCallback((id: string, status: AttendanceStatus) => {
    setRoster(prev => prev.map(p => p.id === id ? { ...p, status } : p));
  }, []);

  const removePerson = useCallback((id: string) => {
    setRoster(prev => prev.filter(p => p.id !== id));
  }, []);

  const stats = {
    total: roster.length,
    present: roster.filter(p => p.status === 'Present').length,
    late: roster.filter(p => p.status === 'Late').length,
    absent: roster.filter(p => p.status === 'Absent').length,
  };

  return {
    roster,
    stats,
    addPerson,
    updatePersonName,
    updatePersonStatus,
    removePerson,
    isLoaded
  };
}
