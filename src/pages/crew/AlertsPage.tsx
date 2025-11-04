import React, { useEffect, useState } from 'react';
import { useAuthStore } from '../../store/authStore';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { AlertCircle, CheckCircle, Info, AlertTriangle } from 'lucide-react';
import { api } from '../../lib/api';
import type { Alert as AlertType } from '../../types';

const AlertsPage: React.FC = () => {
  const { user } = useAuthStore();
  const [alerts, setAlerts] = useState<AlertType[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'unread' | 'critical'>('all');

  useEffect(() => {
    if (user?.id) {
      loadAlerts();
    }
  }, [user?.id]);

  const loadAlerts = async () => {
    try {
      if (!user?.id) return;
      const data = await api.getAlerts(user.id);
      setAlerts(data);
    } finally {
      setLoading(false);
    }
  };

  const handleAcknowledge = async (alertId: string) => {
    try {
      await api.acknowledgeAlert(alertId);
      setAlerts(alerts.map(a =>
        a.id === alertId ? { ...a, acknowledged: true } : a
      ));
    } catch (error) {
      console.error('Failed to acknowledge alert', error);
    }
  };

  const getFilteredAlerts = () => {
    return alerts.filter(a => {
      if (filter === 'unread') return !a.acknowledged;
      if (filter === 'critical') return a.severity === 'high';
      return true;
    });
  };

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'critical':
        return <AlertTriangle size={20} className="text-red-600" />;
      case 'warning':
        return <AlertCircle size={20} className="text-amber-600" />;
      case 'info':
        return <Info size={20} className="text-blue-600" />;
      default:
        return <Info size={20} />;
    }
  };

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case 'high':
        return 'badge-danger';
      case 'medium':
        return 'badge-warning';
      case 'low':
        return 'badge-success';
      default:
        return 'badge-info';
    }
  };

  if (loading) {
    return <LoadingSpinner text="Loading alerts..." />;
  }

  const filteredAlerts = getFilteredAlerts();

  return (
    <div className="container-primary py-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-neutral-900">Alerts & Notifications</h1>
        <p className="text-neutral-600">Stay informed about your health and schedule</p>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2">
        <Button
          variant={filter === 'all' ? 'primary' : 'secondary'}
          size="sm"
          onClick={() => setFilter('all')}
        >
          All ({alerts.length})
        </Button>
        <Button
          variant={filter === 'unread' ? 'primary' : 'secondary'}
          size="sm"
          onClick={() => setFilter('unread')}
        >
          Unread ({alerts.filter(a => !a.acknowledged).length})
        </Button>
        <Button
          variant={filter === 'critical' ? 'primary' : 'secondary'}
          size="sm"
          onClick={() => setFilter('critical')}
        >
          Critical ({alerts.filter(a => a.severity === 'high').length})
        </Button>
      </div>

      {/* Alerts list */}
      <div className="space-y-3">
        {filteredAlerts.length === 0 ? (
          <Card>
            <div className="text-center py-8">
              <CheckCircle size={48} className="mx-auto text-green-600 mb-4" />
              <p className="text-neutral-600">No {filter === 'all' ? '' : filter} alerts</p>
            </div>
          </Card>
        ) : (
          filteredAlerts.map((alert) => (
            <Card key={alert.id}>
              <div className="flex gap-4">
                <div className="flex-shrink-0 mt-1">
                  {getAlertIcon(alert.type)}
                </div>

                <div className="flex-1">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-neutral-900">{alert.title}</h3>
                        <span className={getSeverityBadge(alert.severity)}>
                          {alert.severity.toUpperCase()}
                        </span>
                        {alert.acknowledged && (
                          <span className="badge-success">
                            Acknowledged
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-neutral-600 mb-2">{alert.message}</p>

                      {alert.impact && (
                        <p className="text-sm text-neutral-600 italic mb-2">
                          Impact: {alert.impact}
                        </p>
                      )}

                      {alert.recommendations && alert.recommendations.length > 0 && (
                        <div className="mt-3 pt-3 border-t border-neutral-200">
                          <p className="text-xs font-medium text-neutral-700 mb-2">
                            Recommendations:
                          </p>
                          <ul className="text-xs text-neutral-600 space-y-1">
                            {alert.recommendations.map((rec, idx) => (
                              <li key={idx}>• {rec}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <p className="text-xs text-neutral-500 mt-2">
                        {new Date(alert.timestamp).toLocaleString()}
                      </p>
                    </div>

                    {!alert.acknowledged && (
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => handleAcknowledge(alert.id)}
                      >
                        Acknowledge
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
};

export default AlertsPage;
