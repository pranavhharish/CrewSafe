import React, { useState, useEffect } from 'react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import { AlertCircle, CheckCircle, Activity, Zap, Clock, Eye, Volume2 } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import type { FlightMonitoring } from '../../types';

const AlertManagementPage: React.FC = () => {
  const [activeFlights, setActiveFlights] = useState<FlightMonitoring[]>([]);
  const [selectedFlight, setSelectedFlight] = useState<FlightMonitoring | null>(null);
  const [filterSeverity, setFilterSeverity] = useState<'all' | 'low' | 'medium' | 'high' | 'critical'>('all');

  // Simulate real-time data updates
  useEffect(() => {
    const mockFlights: FlightMonitoring[] = [
      {
        flightNumber: 'AA100',
        pilotId: 'P001',
        startTime: new Date(Date.now() - 3600000).toISOString(),
        status: 'in_flight',
        flightPhase: 'cruise',
        overallRiskScore: 65,
        wearableData: [
          {
            pilotId: 'P001',
            flightNumber: 'AA100',
            timestamp: new Date().toISOString(),
            heartRate: 78,
            heartRateVariability: 52,
            oxygenSaturation: 98,
            bodyTemperature: 37.2,
            respirationRate: 16,
            skinTemperature: 34.8,
            movementIntensity: 0.4,
            stressLevel: 'elevated',
            fatigueIndicators: {
              eyeClosureDuration: 150,
              headMovementVariance: 2.3,
              blinkRate: 18,
              eyeTrackingAccuracy: 92,
            },
            deviceBattery: 65,
            signalQuality: 95,
          },
        ],
        blueskeyeAnalysis: [
          {
            pilotId: 'P001',
            flightNumber: 'AA100',
            timestamp: new Date().toISOString(),
            overallScore: 72,
            eyeTracking: {
              status: 'normal',
              alertness: 75,
              eyeClosureEvents: 3,
              fixationQuality: 88,
            },
            microExpressions: {
              status: 'normal',
              emotionalState: 'neutral',
              confidence: 85,
            },
            voiceAnalysis: {
              stress: 'medium',
              clarity: 92,
              speechRate: 140,
              tone: 'steady',
            },
            cognitiveAssessment: {
              performanceIndex: 78,
              reactionTime: 385,
              responseAccuracy: 96,
              lapses: 1,
            },
            recommendations: [
              'Monitor stress levels closely',
              'Ensure adequate hydration',
              'Consider brief relaxation exercise',
            ],
            requiresIntervention: false,
          },
        ],
        alerts: [
          {
            id: 'ALT001',
            pilotId: 'P001',
            flightNumber: 'AA100',
            timestamp: new Date(Date.now() - 300000).toISOString(),
            alertType: 'stress',
            severity: 'medium',
            source: 'blueskeye_ai',
            title: 'Elevated Stress Level Detected',
            description: 'Voice analysis indicates increased stress. Heart rate elevated but within normal range.',
            metrics: {
              affectedMetric: 'Stress Index',
              currentValue: 68,
              normalRange: [30, 50],
              deviation: 36,
            },
            aiPredictionScore: 88,
            recommendations: ['Implement stress management techniques', 'Increase fluid intake'],
            acknowledged: false,
            resolved: false,
          },
        ],
        crewWellness: [
          {
            pilotId: 'P001',
            name: 'Captain John Smith',
            currentFatigueScore: 62,
            healthStatus: 'caution',
            lastUpdateTime: new Date().toISOString(),
          },
        ],
      },
      {
        flightNumber: 'AA205',
        pilotId: 'P002',
        startTime: new Date(Date.now() - 7200000).toISOString(),
        status: 'in_flight',
        flightPhase: 'descent',
        overallRiskScore: 78,
        wearableData: [
          {
            pilotId: 'P002',
            flightNumber: 'AA205',
            timestamp: new Date().toISOString(),
            heartRate: 95,
            heartRateVariability: 38,
            oxygenSaturation: 97,
            bodyTemperature: 37.5,
            respirationRate: 20,
            skinTemperature: 35.2,
            movementIntensity: 0.8,
            stressLevel: 'high',
            fatigueIndicators: {
              eyeClosureDuration: 280,
              headMovementVariance: 3.5,
              blinkRate: 22,
              eyeTrackingAccuracy: 78,
            },
            deviceBattery: 45,
            signalQuality: 90,
          },
        ],
        blueskeyeAnalysis: [
          {
            pilotId: 'P002',
            flightNumber: 'AA205',
            timestamp: new Date().toISOString(),
            overallScore: 58,
            eyeTracking: {
              status: 'abnormal',
              alertness: 62,
              eyeClosureEvents: 8,
              fixationQuality: 72,
            },
            microExpressions: {
              status: 'abnormal',
              emotionalState: 'fatigued',
              confidence: 92,
            },
            voiceAnalysis: {
              stress: 'high',
              clarity: 85,
              speechRate: 165,
              tone: 'fluctuating',
            },
            cognitiveAssessment: {
              performanceIndex: 62,
              reactionTime: 450,
              responseAccuracy: 88,
              lapses: 3,
            },
            recommendations: [
              'URGENT: Recommend crew rest if possible',
              'Monitor cognitive performance continuously',
              'Ensure co-pilot is fully alert',
            ],
            requiresIntervention: true,
          },
        ],
        alerts: [
          {
            id: 'ALT002',
            pilotId: 'P002',
            flightNumber: 'AA205',
            timestamp: new Date(Date.now() - 900000).toISOString(),
            alertType: 'fatigue',
            severity: 'high',
            source: 'combined',
            title: 'High Fatigue Risk - Multiple Indicators',
            description: 'Extended flight duration combined with elevated fatigue markers detected via Blueskeye AI and wearable sensors.',
            metrics: {
              affectedMetric: 'Composite Fatigue Index',
              currentValue: 82,
              normalRange: [0, 50],
              deviation: 64,
            },
            aiPredictionScore: 94,
            recommendations: [
              'Advise pilot to increase alertness protocols',
              'Consider diverting to nearby airport if condition worsens',
            ],
            acknowledged: false,
            resolved: false,
          },
          {
            id: 'ALT003',
            pilotId: 'P002',
            flightNumber: 'AA205',
            timestamp: new Date(Date.now() - 600000).toISOString(),
            alertType: 'cognitive_decline',
            severity: 'high',
            source: 'blueskeye_ai',
            title: 'Cognitive Performance Decline Detected',
            description: 'Reaction time increased and fixation quality decreased. Eye closure events elevated.',
            metrics: {
              affectedMetric: 'Reaction Time',
              currentValue: 450,
              normalRange: [300, 400],
              deviation: 12.5,
            },
            aiPredictionScore: 91,
            recommendations: ['Implement additional safety protocols', 'Alert cabin crew to monitor'],
            acknowledged: true,
            acknowledgedBy: 'Manager - Sarah Johnson',
            acknowledgedAt: new Date(Date.now() - 300000).toISOString(),
            resolved: false,
          },
        ],
        crewWellness: [
          {
            pilotId: 'P002',
            name: 'Captain Michael Chen',
            currentFatigueScore: 78,
            healthStatus: 'alert',
            lastUpdateTime: new Date().toISOString(),
          },
        ],
      },
    ];

    setActiveFlights(mockFlights);
    if (!selectedFlight && mockFlights.length > 0) {
      setSelectedFlight(mockFlights[0]);
    }

    // Simulate real-time updates every 5 seconds
    const interval = setInterval(() => {
      setActiveFlights(prev => prev.map(flight => ({
        ...flight,
        wearableData: [
          ...flight.wearableData,
          {
            ...flight.wearableData[flight.wearableData.length - 1],
            timestamp: new Date().toISOString(),
            heartRate: flight.wearableData[flight.wearableData.length - 1].heartRate + (Math.random() - 0.5) * 10,
            stressLevel: Math.random() > 0.5 ? 'high' : 'elevated',
          },
        ],
      })));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const getUnresolvedAlerts = () => {
    return activeFlights.flatMap(flight =>
      flight.alerts.filter(alert => !alert.resolved)
    );
  };

  const getCriticalAlerts = () => {
    return getUnresolvedAlerts().filter(alert => alert.severity === 'critical' || alert.severity === 'high');
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'text-red-700 bg-red-50';
      case 'high':
        return 'text-red-600 bg-red-50';
      case 'medium':
        return 'text-amber-600 bg-amber-50';
      case 'low':
        return 'text-blue-600 bg-blue-50';
      default:
        return 'text-neutral-600 bg-neutral-50';
    }
  };

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'badge-danger';
      case 'high':
        return 'badge-danger';
      case 'medium':
        return 'badge-warning';
      case 'low':
        return 'badge-info';
      default:
        return 'badge-success';
    }
  };

  const chartData = selectedFlight?.wearableData.slice(-20).map(data => ({
    time: new Date(data.timestamp).toLocaleTimeString(),
    heartRate: Math.round(data.heartRate),
    stress: data.stressLevel === 'high' ? 75 : data.stressLevel === 'elevated' ? 55 : 35,
  })) || [];

  return (
    <div className="container-primary py-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-neutral-900">In-Flight Alert Management</h1>
        <p className="text-neutral-600">Real-time monitoring with Blueskeye AI & Wearable Data Integration</p>
      </div>

      {/* Critical Alerts Summary */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600">Active Flights</p>
              <p className="text-3xl font-bold text-primary-600">{activeFlights.length}</p>
            </div>
            <Zap size={32} className="text-primary-300" />
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600">Critical Alerts</p>
              <p className="text-3xl font-bold text-red-600">{getCriticalAlerts().length}</p>
            </div>
            <AlertCircle size={32} className="text-red-300" />
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600">Unresolved</p>
              <p className="text-3xl font-bold text-amber-600">{getUnresolvedAlerts().length}</p>
            </div>
            <Clock size={32} className="text-amber-300" />
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600">In-Flight Time</p>
              <p className="text-2xl font-bold text-neutral-900">
                {selectedFlight
                  ? Math.round(
                      (Date.now() - new Date(selectedFlight.startTime).getTime()) / 60000
                    )
                  : 0}
                m
              </p>
            </div>
            <Activity size={32} className="text-neutral-300" />
          </div>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Active Flights List */}
        <div className="lg:col-span-1 space-y-3">
          <Card title="Active Flights" subtitle="Real-time monitoring">
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {activeFlights.map(flight => (
                <div
                  key={flight.flightNumber}
                  onClick={() => setSelectedFlight(flight)}
                  className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${
                    selectedFlight?.flightNumber === flight.flightNumber
                      ? 'border-primary-600 bg-primary-50'
                      : 'border-neutral-200 hover:border-primary-400'
                  }`}
                >
                  <div className="flex items-start justify-between mb-1">
                    <p className="font-semibold text-neutral-900">{flight.flightNumber}</p>
                    <span
                      className={`text-xs font-medium px-2 py-1 rounded ${
                        flight.crewWellness[0]?.healthStatus === 'alert'
                          ? 'badge-danger'
                          : flight.crewWellness[0]?.healthStatus === 'caution'
                          ? 'badge-warning'
                          : 'badge-success'
                      }`}
                    >
                      {flight.crewWellness[0]?.healthStatus.toUpperCase()}
                    </span>
                  </div>
                  <p className="text-xs text-neutral-600 mb-2">
                    {flight.crewWellness[0]?.name}
                  </p>
                  <div className="text-xs text-neutral-500">
                    <p>Phase: {flight.flightPhase}</p>
                    <p>Risk: {flight.overallRiskScore}%</p>
                    <p>Alerts: {flight.alerts.filter(a => !a.resolved).length}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Detailed Flight Monitoring */}
        <div className="lg:col-span-2 space-y-6">
          {selectedFlight && (
            <>
              {/* Wearable Data Chart */}
              <Card
                title={`${selectedFlight.flightNumber} - Real-Time Biometrics`}
                subtitle={selectedFlight.crewWellness[0]?.name}
              >
                <ResponsiveContainer width="100%" height={250}>
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="colorHeartRate" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="time" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Area
                      type="monotone"
                      dataKey="heartRate"
                      stroke="#3b82f6"
                      fillOpacity={1}
                      fill="url(#colorHeartRate)"
                      name="Heart Rate (bpm)"
                    />
                    <Area
                      type="monotone"
                      dataKey="stress"
                      stroke="#ef4444"
                      fillOpacity={0.3}
                      fill="#fca5a5"
                      name="Stress Index"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </Card>

              {/* Current Blueskeye Analysis */}
              <Card title="Blueskeye AI Analysis - Current" subtitle="Real-time cognitive assessment">
                {selectedFlight.blueskeyeAnalysis.length > 0 && (
                  <div className="space-y-4">
                    {(() => {
                      const latest = selectedFlight.blueskeyeAnalysis[
                        selectedFlight.blueskeyeAnalysis.length - 1
                      ];
                      return (
                        <>
                          <div className="grid md:grid-cols-2 gap-4">
                            <div className="bg-neutral-50 p-4 rounded-lg">
                              <div className="flex items-center gap-2 mb-2">
                                <Eye size={18} className="text-primary-600" />
                                <p className="font-semibold text-neutral-900">Eye Tracking</p>
                              </div>
                              <p className="text-sm text-neutral-600">
                                Status: {latest.eyeTracking.status.toUpperCase()}
                              </p>
                              <p className="text-sm text-neutral-600">
                                Alertness: {latest.eyeTracking.alertness}%
                              </p>
                              <p className="text-sm text-neutral-600">
                                Eye Closure Events: {latest.eyeTracking.eyeClosureEvents}
                              </p>
                            </div>

                            <div className="bg-neutral-50 p-4 rounded-lg">
                              <div className="flex items-center gap-2 mb-2">
                                <Volume2 size={18} className="text-primary-600" />
                                <p className="font-semibold text-neutral-900">Voice Analysis</p>
                              </div>
                              <p className="text-sm text-neutral-600">
                                Stress: {latest.voiceAnalysis.stress.toUpperCase()}
                              </p>
                              <p className="text-sm text-neutral-600">
                                Clarity: {latest.voiceAnalysis.clarity}%
                              </p>
                              <p className="text-sm text-neutral-600">
                                Tone: {latest.voiceAnalysis.tone}
                              </p>
                            </div>

                            <div className="bg-neutral-50 p-4 rounded-lg">
                              <p className="font-semibold text-neutral-900 mb-2">
                                Cognitive Performance
                              </p>
                              <p className="text-sm text-neutral-600">
                                Performance Index: {latest.cognitiveAssessment.performanceIndex}%
                              </p>
                              <p className="text-sm text-neutral-600">
                                Reaction Time: {latest.cognitiveAssessment.reactionTime}ms
                              </p>
                              <p className="text-sm text-neutral-600">
                                Lapses: {latest.cognitiveAssessment.lapses}
                              </p>
                            </div>

                            <div className="bg-neutral-50 p-4 rounded-lg">
                              <p className="font-semibold text-neutral-900 mb-2">Overall Score</p>
                              <div className="text-3xl font-bold text-primary-600 mb-2">
                                {latest.overallScore}%
                              </div>
                              {latest.requiresIntervention && (
                                <p className="text-xs font-medium text-red-600">
                                  ⚠️ Requires Intervention
                                </p>
                              )}
                            </div>
                          </div>

                          {latest.recommendations.length > 0 && (
                            <div className="mt-4 pt-4 border-t border-neutral-200">
                              <p className="font-semibold text-neutral-900 mb-2">
                                AI Recommendations
                              </p>
                              <ul className="space-y-1">
                                {latest.recommendations.map((rec, idx) => (
                                  <li key={idx} className="text-sm text-neutral-600 flex gap-2">
                                    <span>•</span>
                                    <span>{rec}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </>
                      );
                    })()}
                  </div>
                )}
              </Card>
            </>
          )}
        </div>
      </div>

      {/* Alerts List */}
      <Card title="Alert History" subtitle={`Filtered by ${filterSeverity === 'all' ? 'all severities' : filterSeverity}`}>
        <div className="mb-4 flex gap-2">
          {(['all', 'low', 'medium', 'high', 'critical'] as const).map(severity => (
            <Button
              key={severity}
              variant={filterSeverity === severity ? 'primary' : 'secondary'}
              size="sm"
              onClick={() => setFilterSeverity(severity)}
            >
              {severity.charAt(0).toUpperCase() + severity.slice(1)}
            </Button>
          ))}
        </div>

        <div className="space-y-3 max-h-96 overflow-y-auto">
          {getUnresolvedAlerts()
            .filter(alert => filterSeverity === 'all' || alert.severity === filterSeverity)
            .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
            .map(alert => (
              <div
                key={alert.id}
                className={`p-4 rounded-lg border-l-4 ${getSeverityColor(alert.severity)}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-semibold text-neutral-900">{alert.title}</h4>
                      <span className={getSeverityBadge(alert.severity)}>
                        {alert.severity.toUpperCase()}
                      </span>
                      <span className="text-xs px-2 py-1 bg-neutral-200 text-neutral-700 rounded">
                        {alert.flightNumber}
                      </span>
                    </div>
                    <p className="text-sm text-neutral-700 mb-2">{alert.description}</p>
                    <div className="text-xs text-neutral-600 mb-2">
                      <p>
                        Source: {alert.source} | AI Confidence: {alert.aiPredictionScore}%
                      </p>
                      <p>{new Date(alert.timestamp).toLocaleString()}</p>
                    </div>

                    {alert.recommendations.length > 0 && (
                      <div className="mt-2 pt-2 border-t border-current border-opacity-20">
                        <p className="text-xs font-medium mb-1">Recommendations:</p>
                        <ul className="space-y-1">
                          {alert.recommendations.map((rec, idx) => (
                            <li key={idx} className="text-xs flex gap-2">
                              <span>→</span>
                              <span>{rec}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col gap-2">
                    {!alert.acknowledged ? (
                      <>
                        <Button variant="primary" size="sm">
                          Acknowledge
                        </Button>
                        <Button variant="secondary" size="sm">
                          Details
                        </Button>
                      </>
                    ) : (
                      <div className="text-xs text-center">
                        <CheckCircle size={20} className="mx-auto text-green-600 mb-1" />
                        <p className="text-neutral-600">
                          Ack. by{' '}
                          {alert.acknowledgedBy?.split(' ')[alert.acknowledgedBy.split(' ').length - 1]}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
        </div>
      </Card>
    </div>
  );
};

export default AlertManagementPage;
