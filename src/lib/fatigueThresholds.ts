/**
 * Unified fatigue score thresholds used across all modes
 * Higher score = Better fitness
 * Score range: 0-100
 */

export const FATIGUE_THRESHOLDS = {
  // FIT threshold: score >= 70
  FIT: 70,
  // CAUTION threshold: 40 <= score < 70
  CAUTION: 40,
  // NOT_FIT threshold: score < 40
  NOT_FIT: 0, // Everything below CAUTION is NOT_FIT
} as const;

/**
 * Get fitness status based on fatigue score
 * @param score - Fatigue score (0-100)
 * @returns Status: 'FIT' | 'CAUTION' | 'NOT_FIT'
 */
export function getStatusFromScore(score: number): 'FIT' | 'CAUTION' | 'NOT_FIT' {
  if (score >= FATIGUE_THRESHOLDS.FIT) return 'FIT';
  if (score >= FATIGUE_THRESHOLDS.CAUTION) return 'CAUTION';
  return 'NOT_FIT';
}

/**
 * Get status color configuration
 * @param score - Fatigue score (0-100)
 * @returns Color config with stroke, text, and background colors
 */
export function getStatusColor(score: number) {
  if (score >= FATIGUE_THRESHOLDS.FIT) {
    return {
      stroke: '#10b981',
      text: 'text-green-600',
      bg: 'bg-green-50',
      bgLight: 'bg-green-100',
      label: 'FIT FOR DUTY',
    };
  }
  if (score >= FATIGUE_THRESHOLDS.CAUTION) {
    return {
      stroke: '#f59e0b',
      text: 'text-amber-600',
      bg: 'bg-amber-50',
      bgLight: 'bg-amber-100',
      label: 'CAUTION',
    };
  }
  return {
    stroke: '#ef4444',
    text: 'text-red-600',
    bg: 'bg-red-50',
    bgLight: 'bg-red-100',
    label: 'NOT FIT',
  };
}

/**
 * Convert crew status (FIT/CAUTION/NOT_FIT) to manager status (fit/marginal/unfit)
 * Both use the same thresholds, just different naming conventions
 * @param status - Crew mode status
 * @returns Manager mode status
 */
export function crewStatusToManagerStatus(status: 'FIT' | 'CAUTION' | 'NOT_FIT'): 'fit' | 'marginal' | 'unfit' {
  switch (status) {
    case 'FIT':
      return 'fit';
    case 'CAUTION':
      return 'marginal';
    case 'NOT_FIT':
      return 'unfit';
  }
}

/**
 * Get manager status directly from fatigue score
 * @param score - Fatigue score (0-100)
 * @returns Manager status: 'fit' | 'marginal' | 'unfit'
 */
export function getManagerStatusFromScore(score: number): 'fit' | 'marginal' | 'unfit' {
  const crewStatus = getStatusFromScore(score);
  return crewStatusToManagerStatus(crewStatus);
}
