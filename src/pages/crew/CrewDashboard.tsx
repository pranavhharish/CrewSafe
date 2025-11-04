import React, { useEffect, useState } from 'react';
import { useBiometricsStore } from '../../store/biometricsStore';
import { useAuthStore } from '../../store/authStore';
import { calculateFatigueScore } from '../../lib/fatigueCalculator';
import FatigueStatusRing from '../../components/crew/FatigueStatusRing';
import Card from '../../components/common/Card';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import Button from '../../components/common/Button';
import { Activity, Heart, Moon, TrendingUp } from 'lucide-react';

const CrewDashboard: React.FC = () => {
  const { user } = useAuthStore();
  const { data: biometrics, loading, fetchBiometrics } = useBiometricsStore();
  const [fatigueScore, setFatigueScore] = useState(0);

  useEffect(() => {
    if (user?.id) {
      fetchBiometrics(user.id);
    }
  }, [user?.id]);

  useEffect(() => {
    if (biometrics) {
      const score = calculateFatigueScore({
        sleep: {
          duration: biometrics.sleep.totalDuration,
          quality: biometrics.sleep.quality,
        },
        hrv: {
          current: biometrics.hrv.current,
          baseline: biometrics.hrv.baseline,
        },
        workload: {
          recentDutyHours: 40,
          timezoneChanges: 0,
        },
        circadian: {
          localTime: new Date().toISOString(),
          bodyClockTime: new Date().toISOString(),
        },
      });
      setFatigueScore(score.score);
    }
  }, [biometrics]);

  if (loading) {
    return <LoadingSpinner text="Loading your dashboard..." />;
  }

  return (
    <div className="container-primary py-6 space-y-6">
      {/* Welcome section */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-neutral-900 mb-2">
          Welcome back, {user?.name}
        </h1>
        <p className="text-neutral-600">
          {user?.rank && `${user.rank} · `}
          Base: {user?.base || 'N/A'}
        </p>
      </div>

      {/* Fatigue Status - Main focus */}
      <Card title="Fatigue Status" subtitle="Your current readiness for duty">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          <FatigueStatusRing score={fatigueScore} size="lg" />
          <div className="flex-1 space-y-4">
            <div className="space-y-2">
              <p className="text-sm font-medium text-neutral-600">
                Your fatigue risk score is calculated based on:
              </p>
              <ul className="space-y-2 text-sm text-neutral-700">
                <li className="flex items-center gap-2">
                  <Moon size={16} className="text-blue-600" />
                  Sleep quality and duration
                </li>
                <li className="flex items-center gap-2">
                  <Heart size={16} className="text-red-600" />
                  Heart rate variability
                </li>
                <li className="flex items-center gap-2">
                  <TrendingUp size={16} className="text-green-600" />
                  Circadian rhythm alignment
                </li>
                <li className="flex items-center gap-2">
                  <Activity size={16} className="text-amber-600" />
                  Recent workload and stress
                </li>
              </ul>
            </div>
            <Button variant="primary" size="md">
              View Detailed Analysis
            </Button>
          </div>
        </div>
      </Card>

      {/* Biometrics cards */}
      {biometrics && (
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Sleep card */}
          <Card>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-neutral-900">Sleep</h3>
                <Moon className="text-blue-600" size={20} />
              </div>
              <div>
                <div className="text-2xl font-bold text-blue-600">
                  {biometrics.sleep.totalDuration.toFixed(1)}h
                </div>
                <p className="text-xs text-neutral-500">
                  Quality: {biometrics.sleep.quality}/5
                </p>
              </div>
            </div>
          </Card>

          {/* HRV card */}
          <Card>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-neutral-900">HRV</h3>
                <Heart className="text-red-600" size={20} />
              </div>
              <div>
                <div className="text-2xl font-bold text-red-600">
                  {biometrics.hrv.current}
                </div>
                <p className="text-xs text-neutral-500">
                  Baseline: {biometrics.hrv.baseline}
                </p>
              </div>
            </div>
          </Card>

          {/* Recovery card */}
          <Card>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-neutral-900">Recovery</h3>
                <TrendingUp className="text-green-600" size={20} />
              </div>
              <div>
                <div className="text-2xl font-bold text-green-600">
                  {biometrics.recoveryScore.value}%
                </div>
                <p className="text-xs text-neutral-500">
                  {biometrics.recoveryScore.level}
                </p>
              </div>
            </div>
          </Card>

          {/* Activity card */}
          <Card>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-neutral-900">Activity</h3>
                <Activity className="text-amber-600" size={20} />
              </div>
              <div>
                <div className="text-2xl font-bold text-amber-600">
                  {biometrics.activity.steps.toLocaleString()}
                </div>
                <p className="text-xs text-neutral-500">
                  {biometrics.activity.calories} cal
                </p>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Quick actions */}
      <Card title="Quick Actions">
        <div className="grid md:grid-cols-3 gap-4">
          <Button variant="primary" fullWidth>
            Pre-Flight Checkout
          </Button>
          <Button variant="secondary" fullWidth>
            View Schedule
          </Button>
          <Button variant="ghost" fullWidth>
            Health Details
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default CrewDashboard;
