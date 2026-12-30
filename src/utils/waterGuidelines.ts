import { ClarityLevel, GuidelineLevel, OdorLevel, WaterObservation, WaterReport } from '../types/water';

export interface ParameterEvaluation {
  label: string;
  valueText: string;
  targetText: string;
  level: GuidelineLevel;
  guidance: string;
}

export function evaluatePh(ph: number): ParameterEvaluation {
  if (ph >= 6.5 && ph <= 8.5) {
    return {
      label: 'pH Balance',
      valueText: ph.toFixed(1),
      targetText: '6.5 – 8.5',
      level: 'Safe Range',
      guidance: 'Within the standard drinking water range for taste and pipe protection.',
    };
  }
  if ((ph >= 6.0 && ph < 6.5) || (ph > 8.5 && ph <= 9.0)) {
    return {
      label: 'pH Balance',
      valueText: ph.toFixed(1),
      targetText: '6.5 – 8.5',
      level: 'Watch Closely',
      guidance:
        ph < 6.5
          ? 'Slightly acidic. Flush cold taps briefly before use and monitor with a repeat strip check.'
          : 'Slightly alkaline. May cause minor scale buildup or bitter taste; re-check after 24 hours.',
    };
  }
  return {
    label: 'pH Balance',
    valueText: ph.toFixed(1),
    targetText: '6.5 – 8.5',
    level: 'Action Needed',
    guidance:
      ph < 6.0
        ? 'Too acidic — can corrode plumbing metals. Avoid drinking until tested by a local lab.'
        : 'Strongly alkaline. Avoid drinking and submit an issue report for utility review.',
  };
}

export function evaluateChlorine(chlorine: number): ParameterEvaluation {
  if (chlorine >= 0.2 && chlorine <= 2.0) {
    return {
      label: 'Free Chlorine',
      valueText: `${chlorine.toFixed(1)} mg/L`,
      targetText: '0.2 – 2.0 mg/L',
      level: 'Safe Range',
      guidance: 'Healthy residual disinfectant level helping keep distribution pipes protected.',
    };
  }
  if (chlorine > 2.0 && chlorine <= 4.0) {
    return {
      label: 'Free Chlorine',
      valueText: `${chlorine.toFixed(1)} mg/L`,
      targetText: '0.2 – 2.0 mg/L',
      level: 'Watch Closely',
      guidance: 'Noticeable chlorine residual (still below 4.0 mg/L limit). Let water sit covered or chill to soften taste.',
    };
  }
  if (chlorine < 0.2) {
    return {
      label: 'Free Chlorine',
      valueText: `${chlorine.toFixed(1)} mg/L`,
      targetText: '0.2 – 2.0 mg/L',
      level: 'Watch Closely',
      guidance: 'Low residual disinfection. Normal for untreated wells, or worth reporting if on a municipal line.',
    };
  }
  return {
    label: 'Free Chlorine',
    valueText: `${chlorine.toFixed(1)} mg/L`,
    targetText: '0.2 – 2.0 mg/L',
    level: 'Action Needed',
    guidance: 'Exceeds recommended maximum (4.0 mg/L). Do not drink directly; report to water utility.',
  };
}

export function evaluateClarity(clarity: ClarityLevel): ParameterEvaluation {
  if (clarity === 'Clear') {
    return {
      label: 'Visual Clarity',
      valueText: clarity,
      targetText: 'Clear',
      level: 'Safe Range',
      guidance: 'No visible cloudiness or suspended particles observed in a clear glass.',
    };
  }
  if (clarity === 'Slightly Cloudy') {
    return {
      label: 'Visual Clarity',
      valueText: clarity,
      targetText: 'Clear',
      level: 'Watch Closely',
      guidance: 'Wait 2 minutes. If bubbles clear from the bottom up, it is harmless trapped air. If haze stays, run the tap or boil before drinking.',
    };
  }
  return {
    label: 'Visual Clarity',
    valueText: clarity,
    targetText: 'Clear',
    level: 'Action Needed',
    guidance: 'Visible sediment or murkiness reduces disinfection reliability. Filter and boil before drinking, and submit an issue report.',
  };
}

export function evaluateOdor(odor: OdorLevel): ParameterEvaluation {
  if (odor === 'None' || odor === 'Slight Chlorine') {
    return {
      label: 'Odor Check',
      valueText: odor,
      targetText: 'None or slight chlorine',
      level: 'Safe Range',
      guidance:
        odor === 'None'
          ? 'No unusual odor detected.'
          : 'A faint clean chlorine scent typically indicates active disinfection.',
    };
  }
  if (odor === 'Earthy / Musty') {
    return {
      label: 'Odor Check',
      valueText: odor,
      targetText: 'None or slight chlorine',
      level: 'Watch Closely',
      guidance: 'Often caused by seasonal source changes or stagnant taps. Flush pipes for 2 minutes or use an activated carbon filter.',
    };
  }
  return {
    label: 'Odor Check',
    valueText: odor,
    targetText: 'None or slight chlorine',
    level: 'Action Needed',
    guidance: 'Metallic, chemical, or sulfur-like odors require investigation. Stop drinking from this tap until confirmed safe.',
  };
}

export function evaluateTemperature(temperature: number): ParameterEvaluation {
  if (temperature >= 8 && temperature <= 22) {
    return {
      label: 'Temperature',
      valueText: `${temperature.toFixed(0)} °C`,
      targetText: '8 – 22 °C',
      level: 'Safe Range',
      guidance: 'Cool drinking water range that discourages bacterial regrowth inside storage lines.',
    };
  }
  if (temperature > 22 && temperature <= 28) {
    return {
      label: 'Temperature',
      valueText: `${temperature.toFixed(0)} °C`,
      targetText: '8 – 22 °C',
      level: 'Watch Closely',
      guidance: 'Warm tap water can allow faster loss of chlorine taste protection. Run the cold tap briefly before collecting.',
    };
  }
  return {
    label: 'Temperature',
    valueText: `${temperature.toFixed(0)} °C`,
    targetText: '8 – 22 °C',
    level: temperature > 28 ? 'Watch Closely' : 'Safe Range',
    guidance:
      temperature > 28
        ? 'Quite warm for drinking water — let lines flush before filling containers and store water in a cool shaded spot.'
        : 'Cold temperature helps preserve freshness and inhibits microbial growth.',
  };
}

export function computeOverallAssessment(input: {
  ph: number;
  chlorine: number;
  clarity: ClarityLevel;
  odor: OdorLevel;
  temperature: number;
}): { overall: GuidelineLevel; evaluations: ParameterEvaluation[]; summary: string } {
  const evaluations = [
    evaluatePh(input.ph),
    evaluateChlorine(input.chlorine),
    evaluateClarity(input.clarity),
    evaluateOdor(input.odor),
    evaluateTemperature(input.temperature),
  ];

  const hasAction = evaluations.some((e) => e.level === 'Action Needed');
  const hasWatch = evaluations.some((e) => e.level === 'Watch Closely');

  if (hasAction) {
    return {
      overall: 'Action Needed',
      evaluations,
      summary:
        'One or more readings fall outside standard household guidelines. Use boiled or alternative drinking water and file an issue report for this location.',
    };
  }
  if (hasWatch) {
    return {
      overall: 'Watch Closely',
      evaluations,
      summary:
        'Most readings look acceptable, though at least one parameter deserves a follow-up check. Flush the tap and re-test within 24 hours.',
    };
  }
  return {
    overall: 'Safe Range',
    evaluations,
    summary:
      'All recorded field indicators fall inside typical WHO and EPA drinking water guidelines. Strip checks are screening tools and do not replace laboratory testing.',
  };
}

export function formatRelativeDate(iso: string): string {
  const date = new Date(iso);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours}h ago`;
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays < 7) return `${diffDays}d ago`;
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function escapeCsvCell(value: string | number): string {
  const str = String(value);
  if (/[",\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function downloadCsv(filename: string, headers: string[], rows: (string | number)[][]) {
  const content = [headers, ...rows].map((row) => row.map(escapeCsvCell).join(',')).join('\n');
  const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function exportReportsCsv(reports: WaterReport[]) {
  downloadCsv(
    'clearwell-community-reports.csv',
    ['Reference', 'Title', 'Category', 'Severity', 'Status', 'Source', 'Ward', 'Location', 'Confirmations', 'Reported At', 'Reporter', 'Description'],
    reports.map((r) => [
      r.referenceCode,
      r.title,
      r.category,
      r.severity,
      r.status,
      r.source,
      r.ward,
      r.location,
      r.confirmations,
      new Date(r.reportedAt).toISOString(),
      r.isAnonymous ? 'Anonymous' : r.reporterName,
      r.description,
    ])
  );
}

export function exportObservationsCsv(observations: WaterObservation[]) {
  downloadCsv(
    'clearwell-water-observations.csv',
    ['Reference', 'Ward', 'Location', 'Source', 'pH', 'Free Chlorine (mg/L)', 'Temperature (C)', 'Clarity', 'Odor', 'Assessment', 'Observed At', 'Observer', 'Notes'],
    observations.map((o) => [
      o.referenceCode,
      o.ward,
      o.location,
      o.source,
      o.ph.toFixed(1),
      o.chlorine.toFixed(1),
      o.temperature.toFixed(0),
      o.clarity,
      o.odor,
      o.assessment,
      new Date(o.observedAt).toISOString(),
      o.observerName,
      o.notes,
    ])
  );
}
