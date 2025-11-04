import React, { useState } from 'react';
import Card from '../common/Card';
import Button from '../common/Button';
import { CheckCircle, AlertCircle, Clock, MessageSquare, Phone } from 'lucide-react';
import type { InFlightAlert } from '../../types';

interface AlertResponsePanelProps {
  alert: InFlightAlert;
  onAcknowledge?: (alertId: string) => void;
  onResolve?: (alertId: string) => void;
  onAction?: (alertId: string, action: string) => void;
}

const AlertResponsePanel: React.FC<AlertResponsePanelProps> = ({
  alert,
  onAcknowledge = () => {},
  onResolve = () => {},
  onAction = () => {}
}) => {
  const [actionNote, setActionNote] = useState('');
  const [showNoteInput, setShowNoteInput] = useState(false);

  const getSeverityColor = (severity: string): string => {
    switch (severity) {
      case 'critical':
        return 'border-red-300 bg-red-50';
      case 'high':
        return 'border-orange-300 bg-orange-50';
      case 'medium':
        return 'border-yellow-300 bg-yellow-50';
      default:
        return 'border-blue-300 bg-blue-50';
    }
  };

  const getSeverityBadgeColor = (severity: string): string => {
    switch (severity) {
      case 'critical':
        return 'bg-red-100 text-red-800';
      case 'high':
        return 'bg-orange-100 text-orange-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-blue-100 text-blue-800';
    }
  };

  const recommendedActions: Record<string, string[]> = {
    fatigue: [
      'Take a 15-minute power nap',
      'Increase cabin oxygen slightly',
      'Request co-pilot to monitor instruments',
      'Implement fatigue countermeasures'
    ],
    health_anomaly: [
      'Contact flight surgeon',
      'Monitor vital signs closely',
      'Request medical support standby',
      'Continue normal operations with caution'
    ],
    stress: [
      'Practice deep breathing exercises',
      'Reduce workload if possible',
      'Request co-pilot assistance',
      'Contact crew resource management'
    ],
    cognitive_decline: [
      'Reduce non-essential tasks',
      'Request enhanced monitoring',
      'Contact ATC for clearance changes',
      'Prepare for potential landing'
    ]
  };

  const actions = recommendedActions[alert.alertType] || [];

  const handleAction = (action: string) => {
    onAction(alert.id, action);
    setShowNoteInput(false);
    setActionNote('');
  };

  return (
    <Card className={`border-2 ${getSeverityColor(alert.severity)}`}>
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-bold text-lg text-neutral-900">{alert.title}</h3>
              <span className={`text-xs font-semibold px-2 py-1 rounded ${getSeverityBadgeColor(alert.severity)}`}>
                {alert.severity.toUpperCase()}
              </span>
              <span className="text-xs px-2 py-1 bg-neutral-200 text-neutral-700 rounded">
                {alert.alertType.replace('_', ' ').toUpperCase()}
              </span>
            </div>
            <p className="text-sm text-neutral-700">{alert.description}</p>
          </div>
          {alert.acknowledged && (
            <CheckCircle size={24} className="text-green-600 flex-shrink-0" />
          )}
        </div>

        {/* Status Info */}
        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="bg-white/50 p-2 rounded">
            <p className="text-neutral-600">Source</p>
            <p className="font-medium text-neutral-900">{alert.source.replace('_', ' ')}</p>
          </div>
          <div className="bg-white/50 p-2 rounded">
            <p className="text-neutral-600">AI Confidence</p>
            <p className="font-medium text-neutral-900">{alert.aiPredictionScore}%</p>
          </div>
          <div className="bg-white/50 p-2 rounded">
            <p className="text-neutral-600">Metric</p>
            <p className="font-medium text-neutral-900">{alert.metrics.affectedMetric}</p>
          </div>
          <div className="bg-white/50 p-2 rounded">
            <p className="text-neutral-600">Deviation</p>
            <p className="font-medium text-neutral-900">{alert.metrics.deviation.toFixed(1)}%</p>
          </div>
        </div>

        {/* Metric Details */}
        <div className="bg-white/50 p-3 rounded text-xs">
          <p className="font-medium text-neutral-900 mb-1">Current Value Analysis</p>
          <p className="text-neutral-700">
            Current: <span className="font-bold">{alert.metrics.currentValue}</span>
            {' | '}
            Normal Range: <span className="font-bold">{alert.metrics.normalRange[0]} - {alert.metrics.normalRange[1]}</span>
          </p>
        </div>

        {/* Recommendations */}
        {alert.recommendations.length > 0 && (
          <div className="border-t border-current border-opacity-20 pt-3">
            <p className="text-sm font-semibold text-neutral-900 mb-2">System Recommendations:</p>
            <ul className="space-y-1">
              {alert.recommendations.map((rec, idx) => (
                <li key={idx} className="text-sm text-neutral-700 flex gap-2">
                  <span className="text-primary-600">→</span>
                  <span>{rec}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Suggested Actions */}
        {actions.length > 0 && (
          <div className="border-t border-current border-opacity-20 pt-3">
            <p className="text-sm font-semibold text-neutral-900 mb-2">Suggested Actions:</p>
            <div className="grid grid-cols-2 gap-2">
              {actions.map((action, idx) => (
                <button
                  key={idx}
                  onClick={() => handleAction(action)}
                  className="text-xs p-2 rounded border border-current border-opacity-30 hover:bg-white/70 transition-colors text-left hover:font-medium"
                >
                  {action}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Response Actions */}
        <div className="border-t border-current border-opacity-20 pt-3 space-y-3">
          {!alert.acknowledged ? (
            <Button
              onClick={() => onAcknowledge(alert.id)}
              className="w-full"
              variant="primary"
              size="sm"
            >
              <CheckCircle size={16} />
              Acknowledge Alert
            </Button>
          ) : !alert.resolved ? (
            <>
              <Button
                onClick={() => onResolve(alert.id)}
                className="w-full"
                variant="primary"
                size="sm"
              >
                <CheckCircle size={16} />
                Mark as Resolved
              </Button>
              <Button
                onClick={() => setShowNoteInput(!showNoteInput)}
                variant="secondary"
                size="sm"
                className="w-full"
              >
                <MessageSquare size={16} />
                Add Note
              </Button>
            </>
          ) : (
            <div className="flex items-center gap-2 text-sm text-green-700 font-medium">
              <CheckCircle size={18} />
              Alert Resolved
            </div>
          )}

          {showNoteInput && (
            <div className="space-y-2">
              <textarea
                value={actionNote}
                onChange={(e) => setActionNote(e.target.value)}
                placeholder="Add your response note here..."
                className="w-full text-xs p-2 border border-neutral-300 rounded resize-none"
                rows={3}
              />
              <Button
                onClick={() => {
                  onAction(alert.id, `Note: ${actionNote}`);
                  setShowNoteInput(false);
                  setActionNote('');
                }}
                variant="primary"
                size="sm"
                className="w-full"
              >
                Save Note
              </Button>
            </div>
          )}

          {/* Contact Links */}
          {alert.severity === 'critical' && (
            <div className="grid grid-cols-2 gap-2">
              <button className="text-xs p-2 rounded border border-red-300 bg-red-50 hover:bg-red-100 transition-colors flex items-center justify-center gap-1 text-red-700">
                <Phone size={14} />
                Call Dispatch
              </button>
              <button className="text-xs p-2 rounded border border-red-300 bg-red-50 hover:bg-red-100 transition-colors flex items-center justify-center gap-1 text-red-700">
                <AlertCircle size={14} />
                Emergency
              </button>
            </div>
          )}
        </div>

        {/* Timestamp */}
        <div className="text-xs text-neutral-500 border-t border-current border-opacity-20 pt-2 flex items-center gap-1">
          <Clock size={12} />
          {new Date(alert.timestamp).toLocaleTimeString()}
        </div>
      </div>
    </Card>
  );
};

export default AlertResponsePanel;
