import React, { useState } from 'react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import { Download, Calendar, FileText, TrendingDown, BarChart3 } from 'lucide-react';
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
} from 'recharts';

interface Report {
  id: string;
  title: string;
  type: 'monthly' | 'weekly' | 'annual';
  date: string;
  fatigueDaysCount: number;
  averageFatigueScore: number;
  status: 'completed' | 'processing';
}

const ReportsPage: React.FC = () => {
  const [dateRange, setDateRange] = useState('30');

  // Mock reports data
  const reports: Report[] = [
    {
      id: '1',
      title: 'Monthly Report - October 2024',
      type: 'monthly',
      date: '2024-10-31',
      fatigueDaysCount: 8,
      averageFatigueScore: 65,
      status: 'completed',
    },
    {
      id: '2',
      title: 'Monthly Report - September 2024',
      type: 'monthly',
      date: '2024-09-30',
      fatigueDaysCount: 6,
      averageFatigueScore: 58,
      status: 'completed',
    },
    {
      id: '3',
      title: 'Annual Report - 2024',
      type: 'annual',
      date: '2024-12-31',
      fatigueDaysCount: 45,
      averageFatigueScore: 62,
      status: 'processing',
    },
  ];

  // Mock historical data
  const fatigueHistory = [
    { date: 'Oct 1', score: 58 },
    { date: 'Oct 5', score: 65 },
    { date: 'Oct 10', score: 72 },
    { date: 'Oct 15', score: 68 },
    { date: 'Oct 20', score: 75 },
    { date: 'Oct 25', score: 70 },
    { date: 'Oct 31', score: 65 },
  ];

  const flightHoursData = [
    { week: 'Week 1', hours: 28, limit: 60 },
    { week: 'Week 2', hours: 32, limit: 60 },
    { week: 'Week 3', hours: 30, limit: 60 },
    { week: 'Week 4', hours: 26, limit: 60 },
  ];

  return (
    <div className="container-primary py-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-neutral-900">Reports & History</h1>
        <p className="text-neutral-600">Review your fatigue and duty history reports</p>
      </div>

      {/* Summary metrics */}
      <div className="grid md:grid-cols-3 gap-4">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600">Avg Fatigue Score (30d)</p>
              <p className="text-3xl font-bold text-primary-600">65</p>
            </div>
            <BarChart3 size={32} className="text-primary-300" />
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600">High Fatigue Days</p>
              <p className="text-3xl font-bold text-red-600">8</p>
            </div>
            <TrendingDown size={32} className="text-red-300" />
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600">Reports Generated</p>
              <p className="text-3xl font-bold text-green-600">{reports.length}</p>
            </div>
            <FileText size={32} className="text-green-300" />
          </div>
        </Card>
      </div>

      {/* Fatigue Trend Chart */}
      <Card title="Fatigue Score Trend" subtitle="Last 30 days">
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={fatigueHistory}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="date" />
            <YAxis domain={[0, 100]} />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="score"
              stroke="#2563eb"
              strokeWidth={2}
              dot={{ fill: '#2563eb', r: 4 }}
              name="Fatigue Score"
            />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      {/* Flight Hours vs Limit */}
      <Card title="Flight Hours Compliance" subtitle="Weekly breakdown">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={flightHoursData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="week" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="hours" fill="#3b82f6" name="Actual Hours" />
            <Bar dataKey="limit" fill="#e5e7eb" name="Limit" />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* Date Range Filter */}
      <Card>
        <div className="flex items-center gap-4">
          <label className="text-sm font-medium text-neutral-700">Filter by period:</label>
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="input-base"
          >
            <option value="7">Last 7 days</option>
            <option value="30">Last 30 days</option>
            <option value="90">Last 90 days</option>
            <option value="365">Last year</option>
          </select>
        </div>
      </Card>

      {/* Reports List */}
      <Card title="Available Reports" subtitle="Download or view reports">
        <div className="space-y-3">
          {reports.map((report) => (
            <div
              key={report.id}
              className="border border-neutral-200 rounded-lg p-4 hover:bg-neutral-50 transition-colors"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <FileText size={20} className="text-primary-600" />
                    <h3 className="font-semibold text-lg">{report.title}</h3>
                    <span
                      className={
                        report.status === 'completed'
                          ? 'badge-success'
                          : 'badge-warning'
                      }
                    >
                      {report.status === 'completed'
                        ? 'Ready'
                        : 'Processing'}
                    </span>
                  </div>

                  <div className="grid md:grid-cols-3 gap-4 mt-3 text-sm">
                    <div className="flex items-center gap-2 text-neutral-600">
                      <Calendar size={16} />
                      <span>{new Date(report.date).toLocaleDateString()}</span>
                    </div>
                    <div className="text-neutral-600">
                      High Fatigue Days: <span className="font-semibold">{report.fatigueDaysCount}</span>
                    </div>
                    <div className="text-neutral-600">
                      Avg Score: <span className="font-semibold">{report.averageFatigueScore}%</span>
                    </div>
                  </div>

                  <p className="text-xs text-neutral-500 mt-2">
                    Type: {report.type.charAt(0).toUpperCase() + report.type.slice(1)}
                  </p>
                </div>

                <div className="flex flex-col gap-2">
                  <Button
                    variant="primary"
                    size="sm"
                    icon={<Download size={16} />}
                    disabled={report.status === 'processing'}
                  >
                    Download PDF
                  </Button>
                  <Button variant="secondary" size="sm">
                    View
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Export Options */}
      <Card title="Bulk Export" subtitle="Export multiple reports">
        <div className="space-y-4">
          <p className="text-sm text-neutral-600">
            Export your fatigue and duty history in various formats for analysis or archival purposes.
          </p>
          <div className="grid md:grid-cols-3 gap-3">
            <Button variant="secondary" icon={<Download size={16} />}>
              Export as CSV
            </Button>
            <Button variant="secondary" icon={<Download size={16} />}>
              Export as PDF
            </Button>
            <Button variant="secondary" icon={<Download size={16} />}>
              Export as JSON
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default ReportsPage;
