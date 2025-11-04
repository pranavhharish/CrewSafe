import React, { useState, useEffect } from 'react';
import Card from '../../components/common/Card';
import BlueskeyeAIPanel from '../../components/common/BlueskeyeAIPanel';
import AlertResponsePanel from '../../components/crew/AlertResponsePanel';
import { AlertCircle, Heart, Activity, Zap, CheckCircle, TrendingUp } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import type { InFlightAlert, WearableData, BlueskeyeAIAnalysis } from '../../types';

const InFlightAlertsPage: React.FC = () => {
  const [flightNumber] = useState('AA100');
  const [isInFlight] = useState(true);
  const [wearableData, setWearableData] = useState<WearableData | null>(null);
  const [blueskeyeAnalysis, setBlueskeyeAnalysis] = useState<BlueskeyeAIAnalysis | null>(null);
  const [alerts, setAlerts] = useState<InFlightAlert[]>([]);
  const [dataHistory, setDataHistory] = useState<WearableData[]>([]);

  // Simulate real-time data stream
  useEffect(() => {
    if (!isInFlight) return;

    const generateWearableData = (): WearableData => ({
      pilotId: 'P001',
      flightNumber,
      timestamp: new Date().toISOString(),
      heartRate: 72 + Math.random() * 30,
      heartRateVariability: 45 + Math.random() * 20,
      oxygenSaturation: 97 + Math.random() * 2,
      bodyTemperature: 36.8 + Math.random() * 0.8,
      respirationRate: 14 + Math.random() * 8,
      skinTemperature: 34.5 + Math.random() * 1,
      movementIntensity: Math.random() * 1,
      stressLevel: Math.random() > 0.7 ? 'high' : Math.random() > 0.4 ? 'elevated' : 'normal',
      fatigueIndicators: {
        eyeClosureDuration: 100 + Math.random() * 300,
        headMovementVariance: 1 + Math.random() * 3,
        blinkRate: 15 + Math.random() * 15,
        eyeTrackingAccuracy: 80 + Math.random() * 15,
      },
      deviceBattery: 60 + Math.random() * 35,
      signalQuality: 88 + Math.random() * 10,
    });

    const generateBlueskeyeAnalysis = (): BlueskeyeAIAnalysis => ({
      pilotId: 'P001',
      flightNumber,
      timestamp: new Date().toISOString(),
      overallScore: 70 + Math.random() * 25,
      eyeTracking: {
        status: Math.random() > 0.85 ? 'abnormal' : 'normal',
        alertness: 70 + Math.random() * 25,
        eyeClosureEvents: Math.floor(Math.random() * 5),
        fixationQuality: 80 + Math.random() * 15,
      },
      microExpressions: {
        status: Math.random() > 0.9 ? 'abnormal' : 'normal',
        emotionalState: ['calm', 'neutral', 'stressed', 'fatigued'][Math.floor(Math.random() * 4)] as any,
        confidence: 80 + Math.random() * 15,
      },
      voiceAnalysis: {
        stress: ['low', 'medium', 'high'][Math.floor(Math.random() * 3)] as any,
        clarity: 85 + Math.random() * 10,
        speechRate: 130 + Math.random() * 50,
        tone: ['steady', 'fluctuating', 'concerning'][Math.floor(Math.random() * 3)] as any,
      },
      cognitiveAssessment: {
        performanceIndex: 75 + Math.random() * 20,
        reactionTime: 350 + Math.random() * 150,
        responseAccuracy: 90 + Math.random() * 8,
        lapses: Math.floor(Math.random() * 3),
      },
      recommendations: [
        'Stay hydrated',
        'Monitor instruments closely',
        'Maintain situational awareness',
      ],
      requiresIntervention: Math.random() > 0.9,
    });

    const newWearable = generateWearableData();
    const newBlueskeye = generateBlueskeyeAnalysis();

    setWearableData(newWearable);
    setBlueskeyeAnalysis(newBlueskeye);
    setDataHistory(prev => [...prev.slice(-30), newWearable]);

    // Generate alerts based on anomalies
    if (newWearable.heartRate > 95) {
      const existingAlert = alerts.find(a => a.alertType === 'health_anomaly' && !a.resolved);
      if (!existingAlert) {
        setAlerts(prev => [
          {
            id: `ALT${Date.now()}`,
            pilotId: 'P001',
            flightNumber,
            timestamp: new Date().toISOString(),
            alertType: 'health_anomaly',
            severity: 'medium',
            source: 'wearable',
            title: 'Elevated Heart Rate Detected',
            description: `Current heart rate: ${Math.round(newWearable.heartRate)} bpm. Monitor for stress or exertion.`,
            metrics: {
              affectedMetric: 'Heart Rate',
              currentValue: newWearable.heartRate,
              normalRange: [60, 85],
              deviation: ((newWearable.heartRate - 85) / 85) * 100,
            },
            aiPredictionScore: 75,
            recommendations: ['Take a deep breath', 'Check cabin pressure', 'Verify vitals'],
            acknowledged: false,
            resolved: false,
          },
          ...prev,
        ]);
      }
    }

    if (newBlueskeye.requiresIntervention) {
      setAlerts(prev => [
        {
          id: `ALT${Date.now()}`,
          pilotId: 'P001',
          flightNumber,
          timestamp: new Date().toISOString(),
          alertType: 'cognitive_decline',
          severity: 'high',
          source: 'blueskeye_ai',
          title: 'Cognitive Performance Alert',
          description: 'Blueskeye AI detected potential cognitive decline. Immediate assessment recommended.',
          metrics: {
            affectedMetric: 'Cognitive Performance Index',
            currentValue: newBlueskeye.cognitiveAssessment.performanceIndex,
            normalRange: [75, 100],
            deviation: Math.max(0, (75 - newBlueskeye.cognitiveAssessment.performanceIndex) / 75) * 100,
          },
          aiPredictionScore: 92,
          recommendations: [
            'Take a moment to refocus',
            'Verify all flight systems',
            'Increase co-pilot communication',
          ],
          acknowledged: false,
          resolved: false,
        },
        ...prev,
      ]);
    }
  }, [isInFlight, flightNumber]);

  const handleAcknowledge = (alertId: string) => {
    setAlerts(prev =>
      prev.map(alert =>
        alert.id === alertId
          ? {
              ...alert,
              acknowledged: true,
              acknowledgedBy: 'Pilot',
              acknowledgedAt: new Date().toISOString(),
            }
          : alert
      )
    );
  };

  const handleResolve = (alertId: string) => {
    setAlerts(prev =>
      prev.map(alert =>
        alert.id === alertId
          ? {
              ...alert,
              resolved: true,
              resolvedAt: new Date().toISOString(),
            }
          : alert
      )
    );
  };

  const handleAction = (alertId: string, action: string) => {
    setAlerts(prev =>
      prev.map(alert =>
        alert.id === alertId
          ? {
              ...alert,
              actionTaken: action,
            }
          : alert
      )
    );
  };

  const chartData = dataHistory.slice(-20).map(data => ({
    time: new Date(data.timestamp).toLocaleTimeString(),
    heartRate: Math.round(data.heartRate),
    oxygenSat: data.oxygenSaturation,
    stress: data.stressLevel === 'high' ? 75 : data.stressLevel === 'elevated' ? 55 : 30,
  }));

  const unacknowledgedAlerts = alerts.filter(a => !a.acknowledged && !a.resolved);
  const activeAlerts = alerts.filter(a => !a.resolved);

  return (
    <div className="container-primary py-6 space-y-6">
      {/* Status Bar */}
      <div className={`p-4 rounded-lg ${isInFlight ? 'bg-amber-50 border border-amber-200' : 'bg-green-50 border border-green-200'}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`w-3 h-3 rounded-full ${isInFlight ? 'bg-amber-600 animate-pulse' : 'bg-green-600'}`} />
            <div>
              <p className="font-semibold text-neutral-900">
                {isInFlight ? 'IN-FLIGHT MONITORING ACTIVE' : 'Ground - Monitoring Standby'}
              </p>
              <p className="text-sm text-neutral-600">Flight {flightNumber}</p>
            </div>
          </div>
          {unacknowledgedAlerts.length > 0 && (
            <div className="flex items-center gap-2 px-3 py-1 bg-red-100 rounded-full">
              <AlertCircle size={16} className="text-red-600" />
              <span className="text-sm font-medium text-red-600">{unacknowledgedAlerts.length} action needed</span>
            </div>
          )}
        </div>
      </div>

      {/* Critical Metrics Dashboard */}
      <div className="grid md:grid-cols-4 gap-4">
        {wearableData && (
          <>
            <Card>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-neutral-600">Heart Rate</p>
                  <p className={`text-3xl font-bold ${
                    wearableData.heartRate > 95 ? 'text-red-600' : 'text-primary-600'
                  }`}>
                    {Math.round(wearableData.heartRate)}
                  </p>
                  <p className="text-xs text-neutral-500 mt-1">bpm</p>
                </div>
                <Heart size={32} className={wearableData.heartRate > 95 ? 'text-red-300' : 'text-primary-300'} />
              </div>
            </Card>

            <Card>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-neutral-600">O₂ Saturation</p>
                  <p className="text-3xl font-bold text-green-600">
                    {Math.round(wearableData.oxygenSaturation)}%
                  </p>
                  <p className="text-xs text-neutral-500 mt-1">Normal</p>
                </div>
                <Activity size={32} className="text-green-300" />
              </div>
            </Card>

            <Card>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-neutral-600">Stress Level</p>
                  <p className={`text-2xl font-bold ${
                    wearableData.stressLevel === 'high'
                      ? 'text-red-600'
                      : wearableData.stressLevel === 'elevated'
                      ? 'text-amber-600'
                      : 'text-green-600'
                  }`}>
                    {wearableData.stressLevel.toUpperCase()}
                  </p>
                </div>
                <Zap size={32} className="text-amber-300" />
              </div>
            </Card>

            <Card>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-neutral-600">Device Battery</p>
                  <p className="text-3xl font-bold text-primary-600">
                    {Math.round(wearableData.deviceBattery)}%
                  </p>
                  <p className="text-xs text-neutral-500 mt-1">Signal: {Math.round(wearableData.signalQuality)}%</p>
                </div>
                <TrendingUp size={32} className="text-primary-300" />
              </div>
            </Card>
          </>
        )}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Biometric Chart */}
        <div className="lg:col-span-2">
          <Card title="Real-Time Biometrics" subtitle="Last 20 updates">
            <ResponsiveContainer width="100%" height={300}>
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
                <Area
                  type="monotone"
                  dataKey="heartRate"
                  stroke="#3b82f6"
                  fillOpacity={1}
                  fill="url(#colorHeartRate)"
                  name="Heart Rate (bpm)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </Card>
        </div>

        {/* Blueskeye AI Status */}
        <Card>
          <BlueskeyeAIPanel analysis={blueskeyeAnalysis} compact={true} showRecommendations={false} />
        </Card>
      </div>

      {/* Active Alerts */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-neutral-900">
          Active Alerts ({activeAlerts.length}) • {unacknowledgedAlerts.length} requiring action
        </h2>
        {activeAlerts.length === 0 ? (
          <Card>
            <div className="text-center py-8">
              <CheckCircle size={48} className="mx-auto text-green-600 mb-2" />
              <p className="text-neutral-600">All clear - No active alerts</p>
            </div>
          </Card>
        ) : (
          <div className="space-y-3 max-h-[600px] overflow-y-auto">
            {activeAlerts.map(alert => (
              <AlertResponsePanel
                key={alert.id}
                alert={alert}
                onAcknowledge={handleAcknowledge}
                onResolve={handleResolve}
                onAction={handleAction}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default InFlightAlertsPage;
