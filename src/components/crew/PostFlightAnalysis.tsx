import React, { useState } from 'react';
import Card from '../common/Card';
import Button from '../common/Button';
import {
  Heart,
  Moon,
  Sun,
  AlertCircle,
  CheckCircle,
  Activity,
  Zap,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import type { FlightDuty } from '../../types';

interface PostFlightData {
  flightNumber: string;
  duration: number; // minutes
  timezonesChange: number;
  departureTime: string;
  arrivalTime: string;
  selfAssessment: {
    mentalState: 'excellent' | 'good' | 'fair' | 'poor';
    physicalState: 'excellent' | 'good' | 'fair' | 'poor';
    stressLevel: 1 | 2 | 3 | 4 | 5; // 1-5 scale
    sleepQuality: 1 | 2 | 3 | 4 | 5; // 1-5 scale
  };
  biometrics: {
    avgHeartRate: number;
    peakHeartRate: number;
    hrvTrend: 'improving' | 'stable' | 'declining';
    stressIndex: number; // 0-100
  };
  fatigueScore: number; // 0-100, where >70 is high fatigue
}

interface RecommendationSet {
  category: string;
  priority: 'critical' | 'high' | 'medium' | 'low';
  recommendations: string[];
  icon: React.ReactNode;
}

interface PostFlightAnalysisProps {
  flight: FlightDuty;
  postFlightData?: PostFlightData;
  nextFlight?: FlightDuty;
  onSaveAnalysis?: (data: PostFlightData) => void;
}

const PostFlightAnalysis: React.FC<PostFlightAnalysisProps> = ({
  flight,
  postFlightData,
  nextFlight,
  onSaveAnalysis,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [hasSubmitted, setHasSubmitted] = useState(!!postFlightData);
  const [formData, setFormData] = useState<PostFlightData>(
    postFlightData || {
      flightNumber: flight.flightNumber,
      duration: 0,
      timezonesChange: 0,
      departureTime: new Date().toISOString(),
      arrivalTime: new Date().toISOString(),
      selfAssessment: {
        mentalState: 'good',
        physicalState: 'good',
        stressLevel: 3,
        sleepQuality: 3,
      },
      biometrics: {
        avgHeartRate: 65,
        peakHeartRate: 95,
        hrvTrend: 'stable',
        stressIndex: 45,
      },
      fatigueScore: 50,
    }
  );

  // Calculate recovery recommendations based on flight and post-flight data
  const generateRecommendations = (): RecommendationSet[] => {
    const data = formData;
    const recommendations: RecommendationSet[] = [];

    // Calculate circadian disruption
    const circadianRisk = Math.abs(data.timezonesChange) > 6 ? 'high' : Math.abs(data.timezonesChange) > 3 ? 'medium' : 'low';

    // Fatigue assessment
    const isFatigued = data.fatigueScore > 70;
    const isHighStress = data.selfAssessment.stressLevel >= 4;

    // Rest requirements calculation (in hours)
    const baseRest = 8;
    const fatigueAdjustment = isFatigued ? 3 : 0;
    const tzAdjustment = Math.abs(data.timezonesChange) * 0.5;
    const totalRestRequired = Math.round(baseRest + fatigueAdjustment + tzAdjustment);

    // 1. Rest & Recovery Recommendations
    recommendations.push({
      category: 'Rest & Recovery',
      priority: isFatigued ? 'critical' : 'high',
      icon: <Moon size={20} />,
      recommendations: [
        `Get ${totalRestRequired} hours of sleep before next duty`,
        `Sleep in a dark, cool room (65-68°F / 18-20°C)`,
        `Avoid caffeine ${Math.min(isFatigued ? 10 : 6, data.fatigueScore / 10)} hours before sleep`,
        isFatigued ? 'Consider brief power nap (20-30 min) if needed' : 'Maintain regular sleep schedule',
        data.biometrics.hrvTrend === 'declining' ? 'Prioritize sleep quality over quantity' : 'Balance sleep duration and quality',
      ],
    });

    // 2. Timezone Adjustment Recommendations
    if (Math.abs(data.timezonesChange) > 0) {
      const goingEast = data.timezonesChange > 0;
      const sleepTime = goingEast
        ? `Sleep ${Math.abs(data.timezonesChange)} hours earlier`
        : `Sleep ${Math.abs(data.timezonesChange)} hours later`;

      recommendations.push({
        category: 'Circadian Alignment',
        priority: circadianRisk === 'high' ? 'high' : 'medium',
        icon: <Sun size={20} />,
        recommendations: [
          sleepTime,
          goingEast
            ? `Seek bright light in morning, avoid afternoon light`
            : `Avoid bright light in morning, seek afternoon light`,
          `Take melatonin 30-60 min before bedtime (0.5-3mg dose)`,
          `Stay hydrated throughout adjustment period`,
          `Gradually adjust meal times to local schedule`,
        ],
      });
    }

    // 3. Nutrition & Hydration
    recommendations.push({
      category: 'Nutrition & Hydration',
      priority: isHighStress ? 'high' : 'medium',
      icon: <Activity size={20} />,
      recommendations: [
        'Drink 1 liter of water per 3 hours of flight duration',
        'Eat balanced meals with protein and complex carbs',
        'Avoid heavy meals 3 hours before sleep',
        isHighStress ? 'Include magnesium-rich foods (nuts, leafy greens)' : 'Maintain balanced micronutrients',
        'Limit alcohol consumption (impairs sleep quality)',
      ],
    });

    // 4. Activity & Exercise
    recommendations.push({
      category: 'Activity & Exercise',
      priority: isFatigued ? 'high' : 'medium',
      icon: <Zap size={20} />,
      recommendations: [
        isFatigued
          ? 'Light stretching or yoga (15-20 min)'
          : 'Moderate exercise (30 min) to improve sleep quality',
        Math.abs(data.timezonesChange) > 6
          ? 'Outdoor walk in morning to reset circadian rhythm'
          : 'Regular physical activity at normal time',
        'Avoid intense exercise within 3 hours of sleep',
        'Morning walks to boost alertness and vitamin D',
      ],
    });

    // 5. Pre-Flight (Next Duty) Preparation
    if (nextFlight) {
      const hoursUntilNextFlight = Math.round(
        (new Date(nextFlight.date).getTime() - new Date().getTime()) / (1000 * 60 * 60)
      );

      recommendations.push({
        category: 'Pre-Flight Preparation',
        priority: hoursUntilNextFlight < 18 ? 'critical' : 'high',
        icon: <AlertCircle size={20} />,
        recommendations: [
          hoursUntilNextFlight < 12
            ? '⚠️ Limited recovery time - prioritize rest'
            : `You have ${hoursUntilNextFlight} hours to recover before next flight`,
          'Complete pre-flight fitness check 2 hours before departure',
          'Hydrate well 1-2 hours before flight',
          'Light meal 1.5-2 hours before departure',
          'Review flight route, weather, and procedures',
          totalRestRequired > 10 ? 'Consider requesting duty extension if fatigued' : 'Monitor fatigue levels closely',
        ],
      });
    }

    // 6. Health Monitoring
    recommendations.push({
      category: 'Health Monitoring',
      priority: data.biometrics.hrvTrend === 'declining' ? 'high' : 'medium',
      icon: <Heart size={20} />,
      recommendations: [
        'Monitor resting heart rate daily',
        'Track sleep quality and duration',
        data.biometrics.hrvTrend === 'declining'
          ? 'HRV declining - focus on stress management and sleep'
          : 'HRV stable - maintain current habits',
        'Note any persistent fatigue or mood changes',
        'Contact AME if symptoms persist beyond 3 days',
      ],
    });

    return recommendations;
  };

  const recommendations = generateRecommendations();
  const averageRecommendations = recommendations.reduce((acc, r) => {
    if (r.priority === 'critical') return 'critical';
    if (r.priority === 'high' && acc !== 'critical') return 'high';
    return acc || 'medium';
  }, '' as string) as 'critical' | 'high' | 'medium' | 'low';

  const getPriorityColor = (priority: string) => {
    switch (priority) {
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

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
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

  const handleSaveAnalysis = () => {
    if (onSaveAnalysis) {
      onSaveAnalysis(formData);
    }
    setHasSubmitted(true);
  };

  return (
    <div>
      {/* Summary Card */}
      <div
        className={`cursor-pointer transition-all ${getPriorityColor(averageRecommendations)} border-l-4 rounded-lg p-4`}
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <h4 className="font-semibold text-neutral-900">Post-Flight Analysis</h4>
              <span className={`text-xs font-semibold px-2 py-1 rounded ${getPriorityBadge(averageRecommendations)}`}>
                {averageRecommendations.toUpperCase()}
              </span>
              {hasSubmitted && <CheckCircle size={18} className="text-green-600" />}
            </div>
            <p className="text-sm text-neutral-700 mb-2">
              Flight {flight.flightNumber} • Fatigue: {Math.round(formData.fatigueScore)}% • Rest needed: {
                Math.round(
                  8 +
                  (formData.fatigueScore > 70 ? 3 : 0) +
                  Math.abs(formData.timezonesChange) * 0.5
                )
              } hrs
            </p>
          </div>
          {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </div>
      </div>

      {/* Expanded Details */}
      {isExpanded && (
        <Card className="mt-3 space-y-6 border border-neutral-200 rounded-lg p-4">
          {/* Self-Assessment Section */}
          {!hasSubmitted && (
            <div className="border-t border-neutral-200 pt-4">
              <h5 className="font-semibold text-neutral-900 mb-4">Post-Flight Self-Assessment</h5>
              <div className="grid md:grid-cols-2 gap-4">
                {/* Mental State */}
                <div>
                  <label className="text-sm font-medium text-neutral-700 mb-2 block">How was your mental state?</label>
                  <select
                    value={formData.selfAssessment.mentalState}
                    onChange={e =>
                      setFormData({
                        ...formData,
                        selfAssessment: {
                          ...formData.selfAssessment,
                          mentalState: e.target.value as any,
                        },
                      })
                    }
                    className="w-full px-3 py-2 border border-neutral-300 rounded-lg text-sm"
                  >
                    <option value="excellent">Excellent - Sharp & Alert</option>
                    <option value="good">Good - Normal fatigue</option>
                    <option value="fair">Fair - Some mental fog</option>
                    <option value="poor">Poor - Significant fatigue</option>
                  </select>
                </div>

                {/* Physical State */}
                <div>
                  <label className="text-sm font-medium text-neutral-700 mb-2 block">How was your physical state?</label>
                  <select
                    value={formData.selfAssessment.physicalState}
                    onChange={e =>
                      setFormData({
                        ...formData,
                        selfAssessment: {
                          ...formData.selfAssessment,
                          physicalState: e.target.value as any,
                        },
                      })
                    }
                    className="w-full px-3 py-2 border border-neutral-300 rounded-lg text-sm"
                  >
                    <option value="excellent">Excellent - No fatigue</option>
                    <option value="good">Good - Normal energy</option>
                    <option value="fair">Fair - Feeling tired</option>
                    <option value="poor">Poor - Very exhausted</option>
                  </select>
                </div>

                {/* Stress Level */}
                <div>
                  <label className="text-sm font-medium text-neutral-700 mb-2 block">
                    Stress Level (1-5): {formData.selfAssessment.stressLevel}
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="5"
                    value={formData.selfAssessment.stressLevel}
                    onChange={e =>
                      setFormData({
                        ...formData,
                        selfAssessment: {
                          ...formData.selfAssessment,
                          stressLevel: parseInt(e.target.value) as any,
                        },
                      })
                    }
                    className="w-full"
                  />
                  <div className="text-xs text-neutral-600 flex justify-between mt-1">
                    <span>Low</span>
                    <span>High</span>
                  </div>
                </div>

                {/* Sleep Quality */}
                <div>
                  <label className="text-sm font-medium text-neutral-700 mb-2 block">
                    Sleep Quality (1-5): {formData.selfAssessment.sleepQuality}
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="5"
                    value={formData.selfAssessment.sleepQuality}
                    onChange={e =>
                      setFormData({
                        ...formData,
                        selfAssessment: {
                          ...formData.selfAssessment,
                          sleepQuality: parseInt(e.target.value) as any,
                        },
                      })
                    }
                    className="w-full"
                  />
                  <div className="text-xs text-neutral-600 flex justify-between mt-1">
                    <span>Poor</span>
                    <span>Excellent</span>
                  </div>
                </div>
              </div>

              {/* Flight Duration & Timezone */}
              <div className="grid md:grid-cols-2 gap-4 mt-4">
                <div>
                  <label className="text-sm font-medium text-neutral-700 mb-2 block">Flight Duration (minutes)</label>
                  <input
                    type="number"
                    value={formData.duration}
                    onChange={e => setFormData({ ...formData, duration: parseInt(e.target.value) })}
                    className="w-full px-3 py-2 border border-neutral-300 rounded-lg text-sm"
                    placeholder="e.g., 300"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-neutral-700 mb-2 block">
                    Timezone Change (±hours)
                  </label>
                  <input
                    type="number"
                    value={formData.timezonesChange}
                    onChange={e => setFormData({ ...formData, timezonesChange: parseInt(e.target.value) })}
                    className="w-full px-3 py-2 border border-neutral-300 rounded-lg text-sm"
                    placeholder="e.g., 5 (positive=east)"
                  />
                </div>
              </div>

              {/* Biometrics */}
              <div className="grid md:grid-cols-3 gap-4 mt-4">
                <div>
                  <label className="text-sm font-medium text-neutral-700 mb-2 block">Avg Heart Rate</label>
                  <input
                    type="number"
                    value={formData.biometrics.avgHeartRate}
                    onChange={e =>
                      setFormData({
                        ...formData,
                        biometrics: { ...formData.biometrics, avgHeartRate: parseInt(e.target.value) },
                      })
                    }
                    className="w-full px-3 py-2 border border-neutral-300 rounded-lg text-sm"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-neutral-700 mb-2 block">Peak Heart Rate</label>
                  <input
                    type="number"
                    value={formData.biometrics.peakHeartRate}
                    onChange={e =>
                      setFormData({
                        ...formData,
                        biometrics: { ...formData.biometrics, peakHeartRate: parseInt(e.target.value) },
                      })
                    }
                    className="w-full px-3 py-2 border border-neutral-300 rounded-lg text-sm"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-neutral-700 mb-2 block">Stress Index (0-100)</label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={formData.biometrics.stressIndex}
                    onChange={e =>
                      setFormData({
                        ...formData,
                        biometrics: { ...formData.biometrics, stressIndex: parseInt(e.target.value) },
                      })
                    }
                    className="w-full px-3 py-2 border border-neutral-300 rounded-lg text-sm"
                  />
                </div>
              </div>

              {/* Fatigue Score */}
              <div className="mt-4">
                <label className="text-sm font-medium text-neutral-700 mb-2 block">
                  Overall Fatigue Score (0-100): {Math.round(formData.fatigueScore)}
                </label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={formData.fatigueScore}
                  onChange={e => setFormData({ ...formData, fatigueScore: parseInt(e.target.value) })}
                  className="w-full"
                />
              </div>

              <Button variant="primary" size="sm" className="w-full mt-4" onClick={handleSaveAnalysis}>
                <CheckCircle size={16} />
                Save Post-Flight Analysis
              </Button>
            </div>
          )}

          {/* Recommendations */}
          <div className="border-t border-neutral-200 pt-4">
            <h5 className="font-semibold text-neutral-900 mb-4">Personalized Recommendations</h5>
            <div className="space-y-4">
              {recommendations.map((rec, idx) => (
                <div key={idx} className={`p-4 rounded-lg border-l-4 ${getPriorityColor(rec.priority)}`}>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="text-primary-600">{rec.icon}</div>
                    <h6 className="font-semibold text-neutral-900">{rec.category}</h6>
                    <span className={`text-xs font-semibold px-2 py-1 rounded ml-auto ${getPriorityBadge(rec.priority)}`}>
                      {rec.priority.toUpperCase()}
                    </span>
                  </div>
                  <ul className="space-y-1">
                    {rec.recommendations.map((r, i) => (
                      <li key={i} className="text-sm text-neutral-700 flex gap-2">
                        <span className="text-primary-600 flex-shrink-0">•</span>
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Flight Warning */}
          {nextFlight && (
            <div className="border-t border-neutral-200 pt-4 bg-blue-50 p-4 rounded-lg">
              <div className="flex items-start gap-2">
                <AlertCircle size={18} className="text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h6 className="font-semibold text-blue-900 mb-1">Upcoming Duty</h6>
                  <p className="text-sm text-blue-800">
                    Next flight: <strong>{nextFlight.flightNumber}</strong> on{' '}
                    <strong>{new Date(nextFlight.date).toLocaleDateString()}</strong>. Ensure you meet the recommended rest
                    requirements before this duty.
                  </p>
                </div>
              </div>
            </div>
          )}
        </Card>
      )}
    </div>
  );
};

export default PostFlightAnalysis;
