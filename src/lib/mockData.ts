import type { Biometrics, FlightDuty, ScheduleSummary, Alert, Pilot } from '../types';
import { randomInt, randomFloat, randomChoice } from './utils';

export const MOCK_PILOTS: Pilot[] = [
  {
    id: 'P12345',
    name: 'Captain Sarah Mitchell',
    rank: 'Captain',
    base: 'LAX',
    timezone: 'PST',
    employeeNumber: 'EMP001',
    email: 'pilot@crewsafe.demo',
    phone: '+1-555-0101',
    certifications: ['CPL', 'ATPL', 'Type Rating 747'],
    aircraftRatings: ['Boeing 747', 'Boeing 787', 'Airbus A380'],
  },
  {
    id: 'P12346',
    name: 'First Officer John Hayes',
    rank: 'First Officer',
    base: 'JFK',
    timezone: 'EST',
    employeeNumber: 'EMP002',
    email: 'fo@crewsafe.demo',
    phone: '+1-555-0102',
    certifications: ['CPL', 'Type Rating 777'],
    aircraftRatings: ['Boeing 777', 'Boeing 787'],
  },
  {
    id: 'P12347',
    name: 'Captain Michael Chen',
    rank: 'Captain',
    base: 'SFO',
    timezone: 'PST',
    employeeNumber: 'EMP003',
    email: 'chen@crewsafe.demo',
    phone: '+1-555-0103',
    certifications: ['CPL', 'ATPL'],
    aircraftRatings: ['Airbus A380', 'Boeing 787'],
  },
];

export function generateMockBiometrics(pilotId: string): Biometrics {
  return {
    pilotId,
    date: new Date().toISOString().split('T')[0],
    lastSync: new Date().toISOString(),
    recoveryScore: {
      value: randomInt(60, 95),
      level: randomChoice(['low', 'medium', 'high'] as const),
      factors: {
        sleep: randomInt(70, 95),
        hrv: randomInt(65, 90),
        restingHR: randomInt(70, 90),
      },
    },
    sleep: {
      totalDuration: randomFloat(6.5, 8.5),
      quality: randomInt(3, 5),
      stages: {
        deep: {
          duration: randomFloat(1.5, 2.5),
          percentage: randomInt(25, 35),
        },
        rem: {
          duration: randomFloat(1.2, 2.0),
          percentage: randomInt(20, 28),
        },
        light: {
          duration: randomFloat(3.0, 4.0),
          percentage: randomInt(40, 50),
        },
      },
      bedtime: '22:30',
      waketime: '06:00',
      efficiency: randomInt(85, 95),
    },
    hrv: {
      current: randomInt(55, 75),
      baseline: 65,
      status: 'normal',
      trend: randomChoice(['up', 'down', 'stable'] as const),
    },
    restingHR: {
      current: randomInt(55, 65),
      baseline: 60,
      status: 'normal',
      trend: randomChoice(['up', 'down', 'stable'] as const),
    },
    activity: {
      steps: randomInt(5000, 10000),
      strain: randomFloat(6, 12),
      maxStrain: 21,
      strainLevel: 'low',
      calories: randomInt(1800, 2500),
    },
    device: {
      type: 'Whoop Band 4.0',
      battery: randomInt(50, 90),
      lastSync: new Date().toISOString(),
    },
  };
}

export function generateMockFlightDuty(): FlightDuty {
  const routes = [
    { route: 'LAX-JFK', departure: '06:00', arrival: '14:30', duration: '5h 30m' },
    { route: 'JFK-LAX', departure: '18:00', arrival: '21:00', duration: '5h 0m' },
    { route: 'SFO-LAX', departure: '08:30', arrival: '10:00', duration: '1h 30m' },
    { route: 'LAX-DEN', departure: '07:00', arrival: '10:30', duration: '2h 30m' },
    { route: 'JFK-MIA', departure: '09:00', arrival: '12:00', duration: '3h 0m' },
    { route: 'LAX-HNL', departure: '11:00', arrival: '14:00', duration: '5h 30m' },
  ];

  const selected = randomChoice(routes);
  const today = new Date();
  const futureDate = new Date(today.getTime() + randomInt(1, 30) * 24 * 60 * 60 * 1000);
  const dateStr = futureDate.toISOString().split('T')[0];

  return {
    id: `FLT-${Date.now()}`,
    date: dateStr,
    flightNumber: `AA${randomInt(100, 999)}`,
    route: selected.route,
    departure: `${dateStr}T${selected.departure}:00Z`,
    arrival: `${dateStr}T${selected.arrival}:00Z`,
    duration: selected.duration,
    aircraft: randomChoice(['Boeing 747', 'Boeing 787', 'Airbus A380']),
    gate: `${randomChoice(['A', 'B', 'C', 'D'])}${randomInt(1, 50)}`,
    crew: {
      captain: 'Captain Sarah Mitchell',
      firstOfficer: 'First Officer John Hayes',
      flightAttendants: randomInt(6, 12),
    },
    riskScore: randomInt(30, 85),
    riskLevel: randomChoice(['low', 'medium', 'high'] as const),
    factors: {
      timezoneChange: randomInt(0, 8),
      layoverDuration: randomInt(8, 48),
      circadianAlignment: randomChoice(['good', 'fair', 'poor'] as const),
      recentWorkload: randomChoice(['light', 'normal', 'heavy'] as const),
    },
    recommendations: [
      'Ensure adequate sleep before departure',
      'Monitor fatigue levels during flight',
      'Consider extra rest after duty',
    ],
    checkoutRequired: true,
    checkoutCompleted: false,
  };
}

export function generateMockSchedule(
  pilotId: string,
  period: string
): ScheduleSummary {
  const duties: FlightDuty[] = [];

  // Generate 15-20 flights for the period
  for (let i = 0; i < randomInt(15, 20); i++) {
    duties.push(generateMockFlightDuty());
  }

  // Calculate summary
  const totalDutyHours = randomFloat(60, 85);
  const totalFlights = duties.length;

  return {
    pilotId,
    period,
    duties: duties.sort(
      (a, b) =>
        new Date(a.departure).getTime() - new Date(b.departure).getTime()
    ),
    summary: {
      totalDutyHours,
      maxDutyHours: 100,
      totalFlights,
      timezones: randomChoice([
        ['PST'],
        ['EST'],
        ['PST', 'MST', 'EST'],
        ['PST', 'EST', 'CST'],
      ]),
      avgRiskScore: randomInt(30, 75),
    },
  };
}

export function generateMockAlerts(pilotId: string): Alert[] {
  const alerts: Alert[] = [];

  const alertTemplates = [
    {
      title: 'Low Sleep Duration',
      message: 'Last night you slept less than recommended 7 hours.',
      severity: 'medium',
      type: 'warning' as const,
    },
    {
      title: 'High Fatigue Risk',
      message: 'Upcoming duty has high fatigue risk due to early departure.',
      severity: 'high',
      type: 'critical' as const,
    },
    {
      title: 'Recovery Low',
      message: 'Your recovery score is below normal. Extra rest recommended.',
      severity: 'medium',
      type: 'warning' as const,
    },
    {
      title: 'Schedule Updated',
      message: 'Your flight schedule has been updated.',
      severity: 'low',
      type: 'info' as const,
    },
    {
      title: 'Biometric Sync',
      message: 'Wearable device synced successfully.',
      severity: 'low',
      type: 'info' as const,
    },
  ];

  const selectedCount = randomInt(1, 3);
  const selected = randomChoice(alertTemplates);

  for (let i = 0; i < selectedCount; i++) {
    const template = i === 0 ? selected : randomChoice(alertTemplates);
    alerts.push({
      id: `ALERT-${Date.now()}-${i}`,
      type: template.type,
      severity: template.severity as 'low' | 'medium' | 'high',
      title: template.title,
      message: template.message,
      timestamp: new Date(
        Date.now() - randomInt(1, 1440) * 60 * 1000
      ).toISOString(),
      acknowledged: Math.random() > 0.5,
      pilotId,
    });
  }

  return alerts;
}
