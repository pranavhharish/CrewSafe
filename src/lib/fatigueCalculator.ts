import type { FatigueScore } from '../types';
import { getStatusFromScore } from './fatigueThresholds';

interface FatigueInputData {
  sleep: { duration: number; quality: number };
  hrv: { current: number; baseline: number };
  workload: { recentDutyHours: number; timezoneChanges: number };
  circadian: { localTime: string; bodyClockTime: string };
  cognitiveTest?: { averageRT: number; baseline: number };
}

/**
 * Calculates the fatigue risk score for a pilot based on multiple factors
 * @param data - Object containing sleep, HRV, workload, and circadian data
 * @returns FatigueScore object with score (0-100), status, and breakdown
 */
export function calculateFatigueScore(data: FatigueInputData): FatigueScore {
  const sleepScore = calculateSleepScore(data.sleep);
  const circadianScore = calculateCircadianScore(data.circadian);
  const workloadScore = calculateWorkloadScore(data.workload);
  const hrvScore = calculateHRVScore(data.hrv);
  const cognitiveBonus = data.cognitiveTest
    ? calculateCognitiveBonus(data.cognitiveTest)
    : 0;

  const totalScore = Math.min(
    100,
    sleepScore * 0.4 +
      circadianScore * 0.3 +
      workloadScore * 0.2 +
      hrvScore * 0.1 +
      cognitiveBonus
  );

  const roundedScore = Math.round(totalScore);
  return {
    score: roundedScore,
    status: getStatusFromScore(roundedScore),
    lastUpdated: new Date().toISOString(),
    breakdown: {
      sleep: Math.round(sleepScore * 0.4),
      circadian: Math.round(circadianScore * 0.3),
      workload: Math.round(workloadScore * 0.2),
      hrv: Math.round(hrvScore * 0.1),
    },
  };
}

function calculateSleepScore(sleep: { duration: number; quality: number }): number {
  // 7-9 hours = 100, < 6 hours or > 10 hours penalty
  // Quality multiplier (1-5 scale)
  const durationScore =
    sleep.duration >= 7 && sleep.duration <= 9
      ? 100
      : 100 - Math.abs(8 - sleep.duration) * 15;

  const qualityMultiplier = sleep.quality / 5;

  return Math.max(0, durationScore * qualityMultiplier);
}

function calculateCircadianScore(circadian: {
  localTime: string;
  bodyClockTime: string;
}): number {
  // Simulate circadian alignment based on time zones
  // WOCL (Window of Circadian Low) = 2:00 AM - 5:59 AM body clock time
  // Penalize duties during WOCL

  const bodyHour = new Date(circadian.bodyClockTime).getHours();
  const isWOCL = bodyHour >= 2 && bodyHour < 6;

  return isWOCL ? 40 : 100;
}

function calculateWorkloadScore(workload: {
  recentDutyHours: number;
  timezoneChanges: number;
}): number {
  // Penalize excessive duty hours in last 7 days
  // Penalize multiple timezone changes

  const dutyPenalty = Math.max(0, (workload.recentDutyHours - 40) * 2);
  const timezonePenalty = workload.timezoneChanges * 10;

  return Math.max(0, 100 - dutyPenalty - timezonePenalty);
}

function calculateHRVScore(hrv: {
  current: number;
  baseline: number;
}): number {
  // Compare current HRV to personal baseline
  // Higher HRV = better recovery

  const deviation = ((hrv.current - hrv.baseline) / hrv.baseline) * 100;

  if (deviation >= 0) return 100;
  if (deviation >= -10) return 80;
  if (deviation >= -20) return 60;
  return 40;
}

function calculateCognitiveBonus(test: {
  averageRT: number;
  baseline: number;
}): number {
  // Faster than baseline = bonus
  // Slower than baseline = no bonus (not penalty, already factored in status)

  const deviation = ((test.baseline - test.averageRT) / test.baseline) * 100;

  return Math.max(0, Math.min(5, deviation / 2));
}

/**
 * Simulate a cognitive test with random response times
 * @returns Object with test metrics
 */
export function simulateCognitiveTest(): {
  averageRT: number;
  lapses: number;
  performance: 'poor' | 'below_normal' | 'normal' | 'above_normal';
} {
  const baseline = 400; // milliseconds
  const variance = Math.random() * 150 - 75; // -75 to +75ms variance

  const averageRT = Math.max(300, baseline + variance);
  const lapses = Math.floor(Math.random() * 5); // 0-4 lapses

  let performance: 'poor' | 'below_normal' | 'normal' | 'above_normal';
  if (averageRT > 500) performance = 'poor';
  else if (averageRT > 450) performance = 'below_normal';
  else if (averageRT > 350) performance = 'normal';
  else performance = 'above_normal';

  return { averageRT: Math.round(averageRT), lapses, performance };
}
