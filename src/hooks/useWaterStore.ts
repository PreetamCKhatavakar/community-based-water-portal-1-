import { useCallback, useEffect, useState } from 'react';
import { INITIAL_OBSERVATIONS, INITIAL_REPORTS } from '../data/seedData';
import {
  ClarityLevel,
  IssueCategory,
  IssueSeverity,
  IssueStatus,
  OdorLevel,
  WaterObservation,
  WaterReport,
  WaterSource,
} from '../types/water';
import { computeOverallAssessment } from '../utils/waterGuidelines';

const STORAGE_KEYS = {
  reports: 'clearwell_reports_v1',
  observations: 'clearwell_observations_v1',
  confirmed: 'clearwell_confirmed_reports_v1',
  checklist: 'clearwell_checklist_v1',
};

function readArray<T>(key: string, fallback: T[]): T[] {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : fallback;
  } catch {
    return fallback;
  }
}

export interface NewReportInput {
  title: string;
  category: IssueCategory;
  severity: IssueSeverity;
  source: WaterSource;
  ward: string;
  location: string;
  description: string;
  reporterName: string;
  isAnonymous: boolean;
}

export interface NewObservationInput {
  ward: string;
  location: string;
  source: WaterSource;
  ph: number;
  chlorine: number;
  temperature: number;
  clarity: ClarityLevel;
  odor: OdorLevel;
  notes: string;
  observerName: string;
}

export function useWaterStore() {
  const [reports, setReports] = useState<WaterReport[]>(() => readArray(STORAGE_KEYS.reports, INITIAL_REPORTS));
  const [observations, setObservations] = useState<WaterObservation[]>(() =>
    readArray(STORAGE_KEYS.observations, INITIAL_OBSERVATIONS)
  );
  const [confirmedIds, setConfirmedIds] = useState<string[]>(() => readArray(STORAGE_KEYS.confirmed, []));
  const [completedChecklistIds, setCompletedChecklistIds] = useState<string[]>(() =>
    readArray(STORAGE_KEYS.checklist, ['chk-1', 'chk-3'])
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.reports, JSON.stringify(reports));
    } catch {
      // Ignore storage quota issues safely
    }
  }, [reports]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.observations, JSON.stringify(observations));
    } catch {
      // Ignore storage quota issues safely
    }
  }, [observations]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.confirmed, JSON.stringify(confirmedIds));
    } catch {
      // Ignore storage quota issues safely
    }
  }, [confirmedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.checklist, JSON.stringify(completedChecklistIds));
    } catch {
      // Ignore storage quota issues safely
    }
  }, [completedChecklistIds]);

  const addReport = useCallback((input: NewReportInput): WaterReport => {
    const nextNum =
      reports.reduce((max, r) => {
        const match = /(\d+)$/.exec(r.referenceCode);
        return match ? Math.max(max, Number(match[1])) : max;
      }, 108) + 1;

    const created: WaterReport = {
      id: `rpt-${Date.now()}`,
      referenceCode: `CW-${nextNum}`,
      title: input.title.trim(),
      category: input.category,
      severity: input.severity,
      status: 'Open',
      source: input.source,
      ward: input.ward,
      location: input.location.trim(),
      description: input.description.trim(),
      reporterName: input.isAnonymous ? 'Anonymous' : input.reporterName.trim() || 'Community Member',
      isAnonymous: input.isAnonymous,
      reportedAt: new Date().toISOString(),
      confirmations: 1,
      isUserCreated: true,
    };

    setReports((prev) => [created, ...prev]);
    setConfirmedIds((prev) => [...prev, created.id]);
    return created;
  }, [reports]);

  const toggleConfirmReport = useCallback(
    (id: string) => {
      const alreadyConfirmed = confirmedIds.includes(id);
      setConfirmedIds((prev) =>
        alreadyConfirmed ? prev.filter((item) => item !== id) : [...prev, id]
      );
      setReports((prev) =>
        prev.map((r) =>
          r.id === id
            ? { ...r, confirmations: Math.max(0, r.confirmations + (alreadyConfirmed ? -1 : 1)) }
            : r
        )
      );
    },
    [confirmedIds]
  );

  const updateReportStatus = useCallback((id: string, status: IssueStatus) => {
    setReports((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
  }, []);

  const deleteReport = useCallback((id: string) => {
    setReports((prev) => prev.filter((r) => r.id !== id));
    setConfirmedIds((prev) => prev.filter((item) => item !== id));
  }, []);

  const addObservation = useCallback((input: NewObservationInput): WaterObservation => {
    const nextNum =
      observations.reduce((max, o) => {
        const match = /(\d+)$/.exec(o.referenceCode);
        return match ? Math.max(max, Number(match[1])) : max;
      }, 214) + 1;

    const { overall } = computeOverallAssessment({
      ph: input.ph,
      chlorine: input.chlorine,
      clarity: input.clarity,
      odor: input.odor,
      temperature: input.temperature,
    });

    const created: WaterObservation = {
      id: `obs-${Date.now()}`,
      referenceCode: `OB-${nextNum}`,
      ward: input.ward,
      location: input.location.trim(),
      source: input.source,
      ph: Number(input.ph.toFixed(1)),
      chlorine: Number(input.chlorine.toFixed(1)),
      temperature: Math.round(input.temperature),
      clarity: input.clarity,
      odor: input.odor,
      notes: input.notes.trim(),
      observerName: input.observerName.trim() || 'Community Volunteer',
      observedAt: new Date().toISOString(),
      assessment: overall,
      isUserCreated: true,
    };

    setObservations((prev) => [created, ...prev]);
    return created;
  }, [observations]);

  const deleteObservation = useCallback((id: string) => {
    setObservations((prev) => prev.filter((o) => o.id !== id));
  }, []);

  const toggleChecklistItem = useCallback((id: string) => {
    setCompletedChecklistIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  }, []);

  const resetChecklist = useCallback(() => {
    setCompletedChecklistIds([]);
  }, []);

  const resetSampleData = useCallback(() => {
    setReports(INITIAL_REPORTS);
    setObservations(INITIAL_OBSERVATIONS);
    setConfirmedIds([]);
    setCompletedChecklistIds(['chk-1', 'chk-3']);
  }, []);

  return {
    reports,
    observations,
    confirmedIds,
    completedChecklistIds,
    addReport,
    toggleConfirmReport,
    updateReportStatus,
    deleteReport,
    addObservation,
    deleteObservation,
    toggleChecklistItem,
    resetChecklist,
    resetSampleData,
  };
}
