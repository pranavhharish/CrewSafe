import React, { useState } from 'react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import { FATIGUE_THRESHOLDS } from '../../lib/fatigueThresholds';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import {
  TrendingUp,
  TrendingDown,
  AlertCircle,
  Activity,
  Clock,
} from 'lucide-react';

const AnalyticsPage: React.FC = () => {
  const [timeRange, setTimeRange] = useState('30');

  // Mock analytics data
  const fatigueScoresTrend = [
    { week: 'Week 1', avg: 58, high: 75, low: 42 },
    { week: 'Week 2', avg: 62, high: 82, low: 48 },
    { week: 'Week 3', avg: 67, high: 88, low: 52 },
    { week: 'Week 4', avg: 64, high: 85, low: 50 },
  ];

  const flightHoursComparison = [
    { crew: 'Smith', scheduled: 60, actual: 58, limit: 60 },
    { crew: 'Johnson', scheduled: 60, actual: 62, limit: 60 },
    { crew: 'Chen', scheduled: 60, actual: 55, limit: 60 },
    { crew: 'Davis', scheduled: 60, actual: 65, limit: 60 },
    { crew: 'Wilson', scheduled: 60, actual: 52, limit: 60 },
  ];

  const crewFatigueDistribution = [
    { name: `Fit (${FATIGUE_THRESHOLDS.FIT}-100)`, value: 8, fill: '#10b981' },
    { name: `Marginal (${FATIGUE_THRESHOLDS.CAUTION}-${FATIGUE_THRESHOLDS.FIT - 1})`, value: 4, fill: '#f59e0b' },
    { name: `Unfit (0-${FATIGUE_THRESHOLDS.CAUTION - 1})`, value: 2, fill: '#ef4444' },
  ];

  const alertsTrend = [
    { date: 'Oct 1', total: 2, critical: 0, warning: 2 },
    { date: 'Oct 5', total: 5, critical: 1, warning: 4 },
    { date: 'Oct 10', total: 3, critical: 0, warning: 3 },
    { date: 'Oct 15', total: 7, critical: 2, warning: 5 },
    { date: 'Oct 20', total: 4, critical: 1, warning: 3 },
    { date: 'Oct 25', total: 6, critical: 1, warning: 5 },
    { date: 'Oct 31', total: 8, critical: 2, warning: 6 },
  ];

  const recoveryScores = [
    { crew: 'Smith', score: 78 },
    { crew: 'Johnson', score: 45 },
    { crew: 'Chen', score: 82 },
    { crew: 'Davis', score: 32 },
    { crew: 'Wilson', score: 75 },
  ];

  return (
    <div className="container-primary py-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900">Analytics Dashboard</h1>
          <p className="text-neutral-600">Team-wide fatigue and operational metrics</p>
        </div>
        <select
          value={timeRange}
          onChange={(e) => setTimeRange(e.target.value)}
          className="input-base"
        >
          <option value="7">Last 7 days</option>
          <option value="30">Last 30 days</option>
          <option value="90">Last 90 days</option>
          <option value="365">Last year</option>
        </select>
      </div>

      {/* Key Metrics */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600">Avg Fatigue Score</p>
              <p className="text-3xl font-bold text-primary-600">64.2%</p>
              <p className="text-xs text-green-600 mt-1">↓ 2.5% from last week</p>
            </div>
            <TrendingDown size={32} className="text-primary-300" />
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600">Fit for Duty</p>
              <p className="text-3xl font-bold text-green-600">80%</p>
              <p className="text-xs text-neutral-500 mt-1">16 of 20 crew</p>
            </div>
            <Activity size={32} className="text-green-300" />
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600">Active Alerts</p>
              <p className="text-3xl font-bold text-red-600">8</p>
              <p className="text-xs text-red-600 mt-1">2 critical</p>
            </div>
            <AlertCircle size={32} className="text-red-300" />
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600">Avg Hours (MTD)</p>
              <p className="text-3xl font-bold text-blue-600">58.4h</p>
              <p className="text-xs text-neutral-500 mt-1">Of 60h limit</p>
            </div>
            <Clock size={32} className="text-blue-300" />
          </div>
        </Card>
      </div>

      {/* Fatigue Trend */}
      <Card title="Fatigue Score Trend" subtitle="Weekly averages">
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={fatigueScoresTrend}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="week" />
            <YAxis domain={[0, 100]} />
            <Tooltip />
            <Legend />
            <Line
              type="monotone"
              dataKey="avg"
              stroke="#2563eb"
              strokeWidth={2}
              name="Average"
              dot={{ fill: '#2563eb', r: 4 }}
            />
            <Line
              type="monotone"
              dataKey="high"
              stroke="#ef4444"
              strokeWidth={1}
              strokeDasharray="5 5"
              name="High"
            />
            <Line
              type="monotone"
              dataKey="low"
              stroke="#10b981"
              strokeWidth={1}
              strokeDasharray="5 5"
              name="Low"
            />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      {/* Two Column Layout */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Flight Hours Compliance */}
        <Card title="Flight Hours vs Limit" subtitle="Individual crew breakdown">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart
              data={flightHoursComparison}
              layout="vertical"
              margin={{ left: 100 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis type="number" />
              <Tooltip />
              <Legend />
              <Bar dataKey="actual" fill="#3b82f6" name="Actual Hours" />
              <Bar dataKey="limit" fill="#e5e7eb" name="Limit" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Crew Fatigue Distribution */}
        <Card title="Crew Status Distribution" subtitle="Current fatigue levels">
          <div className="flex items-center justify-center">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={crewFatigueDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {crewFatigueDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Alerts Trend */}
      <Card title="Alert Trends" subtitle="Daily alert volume">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={alertsTrend}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="critical" fill="#ef4444" name="Critical" />
            <Bar dataKey="warning" fill="#f59e0b" name="Warning" />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* Recovery Scores */}
      <Card title="Crew Recovery Scores" subtitle="Individual recovery readiness">
        <div className="space-y-3">
          {recoveryScores.map((crew) => (
            <div key={crew.crew} className="flex items-center gap-4">
              <div className="w-24 text-sm font-medium text-neutral-900">{crew.crew}</div>
              <div className="flex-1">
                <div className="w-full bg-neutral-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${
                      crew.score >= FATIGUE_THRESHOLDS.FIT
                        ? 'bg-green-600'
                        : crew.score >= FATIGUE_THRESHOLDS.CAUTION
                        ? 'bg-amber-600'
                        : 'bg-red-600'
                    }`}
                    style={{ width: `${crew.score}%` }}
                  />
                </div>
              </div>
              <div className="w-12 text-right font-semibold text-neutral-900">
                {crew.score}%
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Summary Insights */}
      <Card title="Key Insights" subtitle="Data-driven recommendations">
        <div className="space-y-3">
          <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg flex gap-3">
            <AlertCircle size={20} className="text-amber-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-neutral-900 text-sm">
                High Fatigue Alert - First Officer Johnson
              </p>
              <p className="text-xs text-neutral-600 mt-1">
                Fatigue score at 82%. Recommend reducing flight hours next week.
              </p>
            </div>
          </div>

          <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg flex gap-3">
            <Activity size={20} className="text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-neutral-900 text-sm">
                Team Performance Improving
              </p>
              <p className="text-xs text-neutral-600 mt-1">
                Average fatigue scores down 2.5% week-over-week. Continue monitoring.
              </p>
            </div>
          </div>

          <div className="p-3 bg-green-50 border border-green-200 rounded-lg flex gap-3">
            <TrendingUp size={20} className="text-green-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-neutral-900 text-sm">
                Flight Hour Compliance
              </p>
              <p className="text-xs text-neutral-600 mt-1">
                100% of crew within regulatory limits. One crew member exceeding by 5 hours.
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* Export Options */}
      <Card>
        <div className="flex justify-between items-center gap-4">
          <div>
            <p className="font-semibold text-neutral-900">Export Reports</p>
            <p className="text-sm text-neutral-600">Download analytics data in various formats</p>
          </div>
          <div className="flex gap-2">
            <Button variant="secondary">Export PDF</Button>
            <Button variant="secondary">Export CSV</Button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default AnalyticsPage;
