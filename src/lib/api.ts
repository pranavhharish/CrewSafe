import type {
  User,
  Biometrics,
  ScheduleSummary,
  PreFlightCheckout,
  Alert,
  FlightDuty,
} from '../types';
import {
  MOCK_PILOTS,
  generateMockBiometrics,
  generateMockSchedule,
  generateMockAlerts,
  generateMockFlightDuty,
} from './mockData';

const MOCK_USERS = [
  {
    id: 'P12345',
    email: 'pilot@crewsafe.demo',
    password: 'demo123',
    name: 'Captain Sarah Mitchell',
    role: 'pilot' as const,
    rank: 'Captain',
    base: 'LAX',
  },
  {
    id: 'M001',
    email: 'manager@crewsafe.demo',
    password: 'demo123',
    name: 'Michael Chen',
    role: 'manager' as const,
    department: 'Flight Operations',
  },
];

const MOCK_BIOMETRICS_DATA: Record<string, Biometrics> = {};
const MOCK_SCHEDULE_DATA: Record<string, ScheduleSummary> = {};
const MOCK_ALERTS_DATA: Record<string, Alert[]> = {};

class MockAPI {
  private delay(ms: number = 500) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  async login(email: string, password: string): Promise<User> {
    await this.delay();

    const user = MOCK_USERS.find(
      (u) => u.email === email && u.password === password
    );

    if (!user) {
      throw new Error('Invalid credentials');
    }

    const { password: _, ...userWithoutPassword } = user;
    return userWithoutPassword as User;
  }

  async getBiometrics(pilotId: string): Promise<Biometrics> {
    await this.delay();
    if (!MOCK_BIOMETRICS_DATA[pilotId]) {
      MOCK_BIOMETRICS_DATA[pilotId] = generateMockBiometrics(pilotId);
    }
    return MOCK_BIOMETRICS_DATA[pilotId];
  }

  async getSchedule(pilotId: string, period: string): Promise<ScheduleSummary> {
    await this.delay();
    const key = `${pilotId}-${period}`;
    if (!MOCK_SCHEDULE_DATA[key]) {
      MOCK_SCHEDULE_DATA[key] = generateMockSchedule(pilotId, period);
    }
    return MOCK_SCHEDULE_DATA[key];
  }

  async getFlightDuties(
    _pilotId: string,
    limit: number = 10
  ): Promise<FlightDuty[]> {
    await this.delay();
    const duties: FlightDuty[] = [];
    for (let i = 0; i < limit; i++) {
      duties.push(generateMockFlightDuty());
    }
    return duties;
  }

  async submitPreFlightCheckout(
    _checkout: PreFlightCheckout
  ): Promise<{ success: boolean; confirmationId: string }> {
    await this.delay();
    return {
      success: true,
      confirmationId: `PFC-${Date.now()}`,
    };
  }

  async getAlerts(pilotId: string): Promise<Alert[]> {
    await this.delay();
    if (!MOCK_ALERTS_DATA[pilotId]) {
      MOCK_ALERTS_DATA[pilotId] = generateMockAlerts(pilotId);
    }
    return MOCK_ALERTS_DATA[pilotId];
  }

  async acknowledgeAlert(alertId: string): Promise<void> {
    await this.delay();
    // Update mock data
    Object.keys(MOCK_ALERTS_DATA).forEach((pilotId) => {
      const alert = MOCK_ALERTS_DATA[pilotId].find((a) => a.id === alertId);
      if (alert) {
        alert.acknowledged = true;
      }
    });
  }

  async getAllPilots(): Promise<typeof MOCK_PILOTS> {
    await this.delay();
    return MOCK_PILOTS;
  }

  async getPilot(pilotId: string): Promise<(typeof MOCK_PILOTS)[0]> {
    await this.delay();
    const pilot = MOCK_PILOTS.find((p) => p.id === pilotId);
    if (!pilot) {
      throw new Error('Pilot not found');
    }
    return pilot;
  }
}

export const api = new MockAPI();
