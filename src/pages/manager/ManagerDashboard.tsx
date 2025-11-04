import React, { useEffect, useState } from 'react';
import { useAuthStore } from '../../store/authStore';
import { api } from '../../lib/api';
import Card from '../../components/common/Card';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import Button from '../../components/common/Button';
import { AlertCircle, Users, TrendingUp, Eye } from 'lucide-react';
import { FATIGUE_THRESHOLDS } from '../../lib/fatigueThresholds';
import type { Pilot } from '../../types';

const ManagerDashboard: React.FC = () => {
  const { user } = useAuthStore();
  const [pilots, setPilots] = useState<Pilot[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPilots = async () => {
      try {
        const pilotsData = await api.getAllPilots();
        setPilots(pilotsData);
      } finally {
        setLoading(false);
      }
    };

    fetchPilots();
  }, []);

  if (loading) {
    return <LoadingSpinner text="Loading fleet data..." />;
  }

  // Mock statistics
  const fitCount = Math.floor(pilots.length * 0.7);
  const cautionCount = Math.floor(pilots.length * 0.2);
  const notFitCount = pilots.length - fitCount - cautionCount;

  return (
    <div className="container-primary py-6 space-y-6">
      {/* Welcome section */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-neutral-900 mb-2">
          Fleet Overview
        </h1>
        <p className="text-neutral-600">
          {user?.name} · {user?.department || 'Operations Manager'}
        </p>
      </div>

      {/* Summary cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-neutral-900">Total Crew</h3>
              <Users className="text-blue-600" size={20} />
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-600">
                {pilots.length}
              </div>
              <p className="text-xs text-neutral-500">Active pilots</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-neutral-900">Fit for Duty</h3>
              <TrendingUp className="text-green-600" size={20} />
            </div>
            <div>
              <div className="text-2xl font-bold text-green-600">
                {fitCount}
              </div>
              <p className="text-xs text-neutral-500">
                {((fitCount / pilots.length) * 100).toFixed(0)}% of fleet
              </p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-neutral-900">Caution</h3>
              <AlertCircle className="text-amber-600" size={20} />
            </div>
            <div>
              <div className="text-2xl font-bold text-amber-600">
                {cautionCount}
              </div>
              <p className="text-xs text-neutral-500">Require attention</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-neutral-900">Not Fit</h3>
              <AlertCircle className="text-red-600" size={20} />
            </div>
            <div>
              <div className="text-2xl font-bold text-red-600">
                {notFitCount}
              </div>
              <p className="text-xs text-neutral-500">Grounded</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Crew list */}
      <Card title="Crew Members" subtitle="All active pilots in fleet">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-neutral-200">
                <th className="text-left py-3 px-4 font-semibold">Name</th>
                <th className="text-left py-3 px-4 font-semibold">Rank</th>
                <th className="text-left py-3 px-4 font-semibold">Base</th>
                <th className="text-left py-3 px-4 font-semibold">Status</th>
                <th className="text-left py-3 px-4 font-semibold">Action</th>
              </tr>
            </thead>
            <tbody>
              {[
                { ...pilots[0], status: 'fit' },
                { ...pilots[1], status: 'marginal' },
                { ...pilots[2], status: 'unfit' },
               
              ].map((pilot) => (
                <tr key={pilot.id} className="border-b border-neutral-100 hover:bg-neutral-50">
                  <td className="py-3 px-4">{pilot.name}</td>
                  <td className="py-3 px-4">{pilot.rank}</td>
                  <td className="py-3 px-4">{pilot.base}</td>
                  <td className="py-3 px-4">
                    {pilot.status === 'fit' && (
                      <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800">
                        FIT
                      </span>
                    )}
                    {pilot.status === 'marginal' && (
                      <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-800">
                        MARGINAL
                      </span>
                    )}
                    {pilot.status === 'unfit' && (
                      <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-800">
                        UNFIT
                      </span>
                    )}
                    
                  </td>
                  <td className="py-3 px-4">
                    <Button variant="ghost" size="sm" icon={<Eye size={16} />}>
                      View
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Quick actions */}
      <Card title="Manager Actions">
        <div className="grid md:grid-cols-3 gap-4">
          <Button variant="primary" fullWidth>
            Manage Roster
          </Button>
          <Button variant="primary" fullWidth>
            View Alerts
          </Button>
          <Button variant="secondary" fullWidth>
            Analytics
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default ManagerDashboard;
