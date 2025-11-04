import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { useScheduleStore } from '../../store/scheduleStore';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { Calendar, AlertTriangle, TrendingUp, Clock } from 'lucide-react';

const MySchedule: React.FC = () => {
  const { user } = useAuthStore();
  const { duties, loading, fetchDuties } = useScheduleStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (user?.id) {
      fetchDuties(user.id);
    }
  }, [user?.id]);

  const getRiskBadge = (level: string) => {
    const classes = {
      low: 'badge-success',
      medium: 'badge-warning',
      high: 'badge-danger',
    };
    return classes[level as keyof typeof classes] || classes.low;
  };

  const getStatusBadge = (completed: boolean) => {
    return completed
      ? 'badge-success'
      : 'badge-info';
  };

  if (loading) {
    return <LoadingSpinner text="Loading schedule..." />;
  }

  return (
    <div className="container-primary py-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900">Flight Schedule</h1>
          <p className="text-neutral-600">Your upcoming flights and duties</p>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid md:grid-cols-3 gap-4">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600">Upcoming Flights</p>
              <p className="text-3xl font-bold text-primary-600">{duties.length}</p>
            </div>
            <Calendar size={32} className="text-primary-300" />
          </div>
        </Card>
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600">High Risk</p>
              <p className="text-3xl font-bold text-red-600">
                {duties.filter(d => d.riskLevel === 'high').length}
              </p>
            </div>
            <AlertTriangle size={32} className="text-red-300" />
          </div>
        </Card>
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600">Checkouts Needed</p>
              <p className="text-3xl font-bold text-amber-600">
                {duties.filter(d => d.checkoutRequired && !d.checkoutCompleted).length}
              </p>
            </div>
            <TrendingUp size={32} className="text-amber-300" />
          </div>
        </Card>
      </div>

      {/* Flight list */}
      <Card title="Scheduled Flights" subtitle="Sorted by date">
        <div className="space-y-3">
          {duties.length === 0 ? (
            <p className="text-neutral-500 text-center py-8">No flights scheduled</p>
          ) : (
            duties.map((duty) => (
              <div key={duty.id} className="space-y-2">
                <div
                  className="border border-neutral-200 rounded-lg p-4 hover:bg-neutral-50 transition-colors"
                >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-semibold text-lg">{duty.flightNumber}</h3>
                      <span className={`badge-info`}>
                        {duty.route}
                      </span>
                      <span className={getRiskBadge(duty.riskLevel)}>
                        {duty.riskLevel.toUpperCase()} Risk
                      </span>
                      {duty.checkoutRequired && (
                        <span className={getStatusBadge(duty.checkoutCompleted)}>
                          {duty.checkoutCompleted ? 'Checked Out' : 'Checkout Required'}
                        </span>
                      )}
                    </div>

                    <div className="grid md:grid-cols-2 gap-4 mt-3">
                      <div className="flex items-center gap-2 text-sm text-neutral-600">
                        <Calendar size={16} />
                        <span>{new Date(duty.departure).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-neutral-600">
                        <Clock size={16} />
                        <span>
                          {new Date(duty.departure).toLocaleTimeString([], {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}{' '}
                          -{' '}
                          {new Date(duty.arrival).toLocaleTimeString([], {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </span>
                      </div>
                    </div>

                    <div className="mt-2 text-sm text-neutral-600">
                      <p>Aircraft: {duty.aircraft} | Duration: {duty.duration}</p>
                      <p>Crew: Captain {duty.crew.captain} + {duty.crew.flightAttendants} FAs</p>
                    </div>

                    {/* Risk factors */}
                    <div className="mt-3 pt-3 border-t border-neutral-200">
                      <p className="text-xs font-medium text-neutral-700 mb-2">Risk Factors:</p>
                      <ul className="text-xs text-neutral-600 space-y-1">
                        <li>
                          • Circadian: {duty.factors.circadianAlignment}
                        </li>
                        <li>
                          • Workload: {duty.factors.recentWorkload}
                        </li>
                        {duty.factors.timezoneChange && (
                          <li>• Timezone change: +{duty.factors.timezoneChange} hours</li>
                        )}
                      </ul>
                    </div>

                    {/* Recommendations */}
                    {duty.recommendations.length > 0 && (
                      <div className="mt-3 pt-3 border-t border-neutral-200">
                        <p className="text-xs font-medium text-neutral-700 mb-2">Recommendations:</p>
                        <ul className="text-xs text-neutral-600 space-y-1">
                          {duty.recommendations.map((rec, idx) => (
                            <li key={idx}>• {rec}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col gap-2">
                    {duty.checkoutRequired && !duty.checkoutCompleted && (
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => navigate(`/crew/checkout/${duty.flightNumber}`)}
                      >
                        Pre-Flight
                      </Button>
                    )}
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => {}}
                    >
                      Details
                    </Button>
                  </div>
                </div>
              </div>
            </div>
            ))
          )}
        </div>
      </Card>
    </div>
  );
};

export default MySchedule;
