import { useCallback, useEffect, useRef, useState } from 'react';
import { submitLead } from '../services/leadService';

export const SIMULATION_COUNT_KEY = 'sim2027_simulation_count';
export const LEAD_UNLOCKED_KEY = 'sim2027_lead_unlocked';

function readCount(): number {
  if (typeof window === 'undefined') {
    return 0;
  }
  try {
    const raw = window.localStorage.getItem(SIMULATION_COUNT_KEY);
    const parsed = raw ? Number.parseInt(raw, 10) : 0;
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  } catch {
    return 0;
  }
}

function writeCount(value: number): void {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    window.localStorage.setItem(SIMULATION_COUNT_KEY, String(value));
  } catch {
    // Ignora se storage estiver bloqueado
  }
}

function readUnlocked(): boolean {
  if (typeof window === 'undefined') {
    return false;
  }
  try {
    return window.localStorage.getItem(LEAD_UNLOCKED_KEY) === 'true';
  } catch {
    return false;
  }
}

function writeUnlocked(): void {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    window.localStorage.setItem(LEAD_UNLOCKED_KEY, 'true');
  } catch {
    // Ignora se storage estiver bloqueado
  }
}

export interface UseEmailGateResult {
  readonly simulationCount: number;
  readonly isUnlocked: boolean;
  readonly isModalOpen: boolean;
  readonly isSubmitting: boolean;
  readonly requestSimulation: (onAllow: () => void) => void;
  readonly unlockWithEmail: (
    email: string,
    metadata?: Record<string, unknown>,
  ) => Promise<void>;
  readonly closeModal: () => void;
}

export function useEmailGate(): UseEmailGateResult {
  // Inicializa determinístico para evitar divergência de hidratação SSR
  const [simulationCount, setSimulationCount] = useState<number>(0);
  const [isUnlocked, setIsUnlocked] = useState<boolean>(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const pendingActionRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    setSimulationCount(readCount());
    setIsUnlocked(readUnlocked());
  }, []);

  const incrementAndRun = useCallback((action: () => void) => {
    const next = readCount() + 1;
    writeCount(next);
    setSimulationCount(next);
    action();
  }, []);

  const requestSimulation = useCallback(
    (onAllow: () => void) => {
      const currentCount = readCount();
      const currentlyUnlocked = readUnlocked();

      if (currentCount === 0 || currentlyUnlocked) {
        incrementAndRun(onAllow);
        return;
      }

      pendingActionRef.current = onAllow;
      setIsModalOpen(true);
    },
    [incrementAndRun],
  );

  const unlockWithEmail = useCallback(
    async (email: string, metadata?: Record<string, unknown>) => {
      setIsSubmitting(true);
      try {
        await submitLead(email, metadata);
        writeUnlocked();
        setIsUnlocked(true);
        setIsModalOpen(false);

        const pending = pendingActionRef.current;
        pendingActionRef.current = null;
        if (pending) {
          incrementAndRun(pending);
        }
      } finally {
        setIsSubmitting(false);
      }
    },
    [incrementAndRun],
  );

  const closeModal = useCallback(() => {
    setIsModalOpen(false);
    pendingActionRef.current = null;
  }, []);

  return {
    simulationCount,
    isUnlocked,
    isModalOpen,
    isSubmitting,
    requestSimulation,
    unlockWithEmail,
    closeModal,
  };
}
