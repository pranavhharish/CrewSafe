export const UserRole = {
  PILOT: 'pilot' as const,
  MANAGER: 'manager' as const,
} as const;

export type UserRoleType = typeof UserRole[keyof typeof UserRole];

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRoleType;
  rank?: string;
  base?: string;
  department?: string;
}

export interface Pilot {
  id: string;
  name: string;
  rank: string;
  base: string;
  timezone: string;
  employeeNumber: string;
  email: string;
  phone: string;
  certifications: string[];
  aircraftRatings: string[];
}

export interface Biometrics {
  pilotId: string;
  date: string;
  lastSync: string;
  recoveryScore: {
    value: number;
    level: 'low' | 'medium' | 'high';
    factors: {
      sleep: number;
      hrv: number;
      restingHR: number;
    };
  };
  sleep: {
    totalDuration: number;
    quality: number;
    stages: {
      deep: { duration: number; percentage: number };
      rem: { duration: number; percentage: number };
      light: { duration: number; percentage: number };
    };
    bedtime: string;
    waketime: string;
    efficiency: number;
  };
  hrv: {
    current: number;
    baseline: number;
    status: 'low' | 'normal' | 'high';
    trend: 'up' | 'down' | 'stable';
  };
  restingHR: {
    current: number;
    baseline: number;
    status: 'low' | 'normal' | 'high';
    trend: 'up' | 'down' | 'stable';
  };
  activity: {
    steps: number;
    strain: number;
    maxStrain: number;
    strainLevel: 'low' | 'medium' | 'high';
    calories: number;
  };
  device: {
    type: string;
    battery: number;
    lastSync: string;
  };
}

export interface FatigueScore {
  score: number;
  status: 'NOT_FIT' | 'CAUTION' | 'FIT';
  lastUpdated: string;
  breakdown: {
    sleep: number;
    circadian: number;
    workload: number;
    hrv?: number;
  };
}

export interface FlightDuty {
  id: string;
  date: string;
  flightNumber: string;
  route: string;
  departure: string;
  arrival: string;
  duration: string;
  aircraft: string;
  gate?: string;
  crew: {
    captain: string;
    firstOfficer: string;
    flightAttendants: number;
  };
  riskScore: number;
  riskLevel: 'low' | 'medium' | 'high';
  factors: {
    timezoneChange?: number;
    layoverDuration?: number;
    circadianAlignment: 'good' | 'fair' | 'poor';
    recentWorkload: 'light' | 'normal' | 'heavy';
  };
  recommendations: string[];
  checkoutRequired: boolean;
  checkoutCompleted: boolean;
  checkoutId?: string;
}

export interface PreFlightCheckout {
  id: string;
  pilotId: string;
  flightNumber: string;
  timestamp: string;
  steps: {
    sleepReport: {
      source: 'wearable' | 'manual';
      totalSleep: number;
      deep: number;
      rem: number;
      light: number;
      quality: number;
      bedtime: string;
      waketime: string;
      manualOverride: boolean;
    };
    selfAssessment: {
      sleepinessScale: number;
      symptoms: string[];
    };
    blueskeyeScan: {
      score: number;
      eyeTracking: 'normal' | 'abnormal';
      microExpressions: 'normal' | 'abnormal';
      voiceStress: 'low' | 'medium' | 'high';
      responseTime: 'good' | 'fair' | 'poor';
    };
    cognitiveTest: {
      averageRT: number;
      baseline: number;
      performance: 'poor' | 'below_normal' | 'normal' | 'above_normal';
      lapses: number;
    };
  };
  finalScore: number;
  status: 'NOT_FIT' | 'CAUTION' | 'FIT';
  advisories: string[];
  confirmed: boolean;
}

export interface Alert {
  id: string;
  type: 'info' | 'warning' | 'critical';
  severity: 'low' | 'medium' | 'high';
  title: string;
  message: string;
  impact?: string;
  recommendations?: string[];
  timestamp: string;
  acknowledged: boolean;
  pilotId?: string;
  flightNumber?: string;
}

export interface ScheduleSummary {
  pilotId: string;
  period: string;
  duties: FlightDuty[];
  summary: {
    totalDutyHours: number;
    maxDutyHours: number;
    totalFlights: number;
    timezones: string[];
    avgRiskScore: number;
  };
}

// In-flight monitoring and real-time data types
export interface WearableData {
  pilotId: string;
  flightNumber: string;
  timestamp: string;
  heartRate: number;
  heartRateVariability: number;
  oxygenSaturation: number;
  bodyTemperature: number;
  respirationRate: number;
  skinTemperature: number;
  movementIntensity: number;
  stressLevel: 'low' | 'normal' | 'elevated' | 'high';
  fatigueIndicators: {
    eyeClosureDuration: number; // milliseconds
    headMovementVariance: number;
    blinkRate: number;
    eyeTrackingAccuracy: number;
  };
  deviceBattery: number;
  signalQuality: number;
}

export interface BlueskeyeAIAnalysis {
  pilotId: string;
  flightNumber: string;
  timestamp: string;
  overallScore: number; // 0-100
  eyeTracking: {
    status: 'normal' | 'abnormal';
    alertness: number; // 0-100
    eyeClosureEvents: number;
    fixationQuality: number;
  };
  microExpressions: {
    status: 'normal' | 'abnormal';
    emotionalState: 'calm' | 'neutral' | 'stressed' | 'fatigued';
    confidence: number; // 0-100
  };
  voiceAnalysis: {
    stress: 'low' | 'medium' | 'high';
    clarity: number; // 0-100
    speechRate: number; // words per minute
    tone: 'steady' | 'fluctuating' | 'concerning';
  };
  cognitiveAssessment: {
    performanceIndex: number; // 0-100
    reactionTime: number; // milliseconds
    responseAccuracy: number; // percentage
    lapses: number;
  };
  recommendations: string[];
  requiresIntervention: boolean;
}

export interface InFlightAlert {
  id: string;
  pilotId: string;
  flightNumber: string;
  timestamp: string;
  alertType: 'fatigue' | 'health_anomaly' | 'stress' | 'cognitive_decline' | 'environmental' | 'system';
  severity: 'low' | 'medium' | 'high' | 'critical';
  source: 'blueskeye_ai' | 'wearable' | 'combined' | 'system';
  title: string;
  description: string;
  metrics: {
    affectedMetric: string;
    currentValue: number;
    normalRange: [number, number];
    deviation: number; // percentage
  };
  aiPredictionScore: number; // confidence 0-100
  recommendations: string[];
  actionTaken?: string;
  acknowledged: boolean;
  acknowledgedBy?: string;
  acknowledgedAt?: string;
  resolved: boolean;
  resolvedAt?: string;
}

export interface FlightMonitoring {
  flightNumber: string;
  pilotId: string;
  startTime: string;
  endTime?: string;
  status: 'pre_flight' | 'in_flight' | 'post_flight' | 'completed';
  wearableData: WearableData[];
  blueskeyeAnalysis: BlueskeyeAIAnalysis[];
  alerts: InFlightAlert[];
  overallRiskScore: number;
  flightPhase: 'preflight' | 'takeoff' | 'climb' | 'cruise' | 'descent' | 'landing' | 'post_flight';
  crewWellness: {
    pilotId: string;
    name: string;
    currentFatigueScore: number;
    healthStatus: 'normal' | 'caution' | 'alert';
    lastUpdateTime: string;
  }[];
}
