import React, { useEffect } from 'react';
import { useBiometricsStore } from '../../store/biometricsStore';
import { useAuthStore } from '../../store/authStore';
import Card from '../../components/common/Card';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { Heart, Activity, Moon, TrendingUp } from 'lucide-react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

const Health: React.FC = () => {
  const { user } = useAuthStore();
  const { data: biometrics, loading, fetchBiometrics } = useBiometricsStore();

  useEffect(() => {
    if (user?.id) {
      fetchBiometrics(user.id);
    }
  }, [user?.id]);

  if (loading || !biometrics) {
    return <LoadingSpinner text="Loading health data..." />;
  }

  // Mock time series data for charts
  const sleepData = [
    { day: 'Mon', hours: 6.5, quality: 3 },
    { day: 'Tue', hours: 7.2, quality: 4 },
    { day: 'Wed', hours: 8.1, quality: 4 },
    { day: 'Thu', hours: 7.8, quality: 4 },
    { day: 'Fri', hours: 6.9, quality: 3 },
    { day: 'Sat', hours: 8.5, quality: 5 },
    { day: 'Sun', hours: 8.0, quality: 4 },
  ];

  const hrvData = [
    { day: 'Mon', hrv: 45 },
    { day: 'Tue', hrv: 52 },
    { day: 'Wed', hrv: 58 },
    { day: 'Thu', hrv: 62 },
    { day: 'Fri', hrv: 55 },
    { day: 'Sat', hrv: 68 },
    { day: 'Sun', hrv: 65 },
  ];

  const sleepStagesData = [
    { name: 'Deep', value: biometrics.sleep.stages.deep.percentage, fill: '#1e40af' },
    { name: 'REM', value: biometrics.sleep.stages.rem.percentage, fill: '#7c3aed' },
    { name: 'Light', value: biometrics.sleep.stages.light.percentage, fill: '#60a5fa' },
  ];

  const activityData = [
    { category: 'Steps', value: biometrics.activity.steps / 1000 },
    { category: 'Strain', value: biometrics.activity.strain },
    { category: 'Calories', value: biometrics.activity.calories / 100 },
  ];

  return (
    <div className="container-primary py-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-neutral-900">Health & Biometrics</h1>
        <p className="text-neutral-600">Your detailed health metrics and trends</p>
      </div>

      {/* Key metrics cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600">Recovery Score</p>
              <p className="text-3xl font-bold text-green-600">
                {biometrics.recoveryScore.value}%
              </p>
              <p className="text-xs text-neutral-500 mt-1">
                Level: {biometrics.recoveryScore.level}
              </p>
            </div>
            <TrendingUp size={32} className="text-green-300" />
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600">Sleep Duration</p>
              <p className="text-3xl font-bold text-blue-600">
                {biometrics.sleep.totalDuration.toFixed(1)}h
              </p>
              <p className="text-xs text-neutral-500 mt-1">
                Quality: {biometrics.sleep.quality}/5
              </p>
            </div>
            <Moon size={32} className="text-blue-300" />
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600">Heart Rate Variability</p>
              <p className="text-3xl font-bold text-red-600">
                {biometrics.hrv.current}
              </p>
              <p className="text-xs text-neutral-500 mt-1">
                Baseline: {biometrics.hrv.baseline}
              </p>
            </div>
            <Heart size={32} className="text-red-300" />
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600">Activity</p>
              <p className="text-3xl font-bold text-amber-600">
                {(biometrics.activity.steps / 1000).toFixed(1)}k
              </p>
              <p className="text-xs text-neutral-500 mt-1">
                steps today
              </p>
            </div>
            <Activity size={32} className="text-amber-300" />
          </div>
        </Card>
      </div>

      {/* Sleep and HRV charts */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Sleep Chart */}
        <Card title="Sleep Pattern (7 days)" subtitle="Hours and quality">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={sleepData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="hours" fill="#3b82f6" name="Hours" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* HRV Chart */}
        <Card title="Heart Rate Variability (7 days)" subtitle="Trend analysis">
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={hrvData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="hrv"
                stroke="#ef4444"
                strokeWidth={2}
                dot={{ fill: '#ef4444', r: 4 }}
                name="HRV"
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Sleep stages and activity */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Sleep Stages */}
        <Card title="Sleep Stages Distribution" subtitle="Last night">
          <div className="flex items-center justify-center">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={sleepStagesData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name} ${value}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {sleepStagesData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Activity Breakdown */}
        <Card title="Activity Metrics" subtitle="Today's overview">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={activityData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="category" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#10b981" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Detailed metrics */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card title="Sleep Details" subtitle="Last night analysis">
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-neutral-600">Bedtime</span>
              <span className="font-semibold">{biometrics.sleep.bedtime}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-neutral-600">Wake Time</span>
              <span className="font-semibold">{biometrics.sleep.waketime}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-neutral-600">Deep Sleep</span>
              <span className="font-semibold">
                {biometrics.sleep.stages.deep.duration.toFixed(1)}h (
                {biometrics.sleep.stages.deep.percentage}%)
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-neutral-600">REM Sleep</span>
              <span className="font-semibold">
                {biometrics.sleep.stages.rem.duration.toFixed(1)}h (
                {biometrics.sleep.stages.rem.percentage}%)
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-neutral-600">Light Sleep</span>
              <span className="font-semibold">
                {biometrics.sleep.stages.light.duration.toFixed(1)}h (
                {biometrics.sleep.stages.light.percentage}%)
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-neutral-600">Sleep Efficiency</span>
              <span className="font-semibold">{biometrics.sleep.efficiency}%</span>
            </div>
          </div>
        </Card>

        <Card title="Resting Heart Rate" subtitle="Recovery indicator">
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-neutral-600">Current RHR</span>
              <span className="font-semibold text-lg">{biometrics.restingHR.current} bpm</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-neutral-600">Baseline RHR</span>
              <span className="font-semibold">{biometrics.restingHR.baseline} bpm</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-neutral-600">Status</span>
              <span className={`badge-info`}>
                {biometrics.restingHR.status.toUpperCase()}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-neutral-600">Trend</span>
              <span className="font-semibold">
                {biometrics.restingHR.trend === 'up' ? '↑' : biometrics.restingHR.trend === 'down' ? '↓' : '→'}{' '}
                {biometrics.restingHR.trend}
              </span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Health;
