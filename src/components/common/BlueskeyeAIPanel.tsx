import React from 'react';
import Card from './Card';
import { AlertCircle, CheckCircle, AlertTriangle, Eye, Volume2, Brain, TrendingUp } from 'lucide-react';
import type { BlueskeyeAIAnalysis } from '../../types';

interface BlueskeyeAIPanelProps {
  analysis: BlueskeyeAIAnalysis | null;
  showRecommendations?: boolean;
  compact?: boolean;
}

const BlueskeyeAIPanel: React.FC<BlueskeyeAIPanelProps> = ({
  analysis,
  showRecommendations = true,
  compact = false
}) => {
  if (!analysis) {
    return <div className="text-sm text-neutral-500">No analysis data available</div>;
  }

  const getScoreColor = (score: number): string => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-amber-600';
    return 'text-red-600';
  };

  const getScoreBgColor = (score: number): string => {
    if (score >= 80) return 'bg-green-100';
    if (score >= 60) return 'bg-amber-100';
    return 'bg-red-100';
  };

  const getStatusIcon = (status: 'normal' | 'abnormal') => {
    return status === 'normal'
      ? <CheckCircle size={16} className="text-green-600" />
      : <AlertTriangle size={16} className="text-red-600" />;
  };

  const MetricRow = ({ label, value, unit, score }: { label: string; value: string | number; unit?: string; score?: number }) => (
    <div className="flex items-center justify-between py-2 border-b border-neutral-100 last:border-0">
      <span className="text-sm text-neutral-600">{label}</span>
      <div className="flex items-center gap-2">
        <span className="text-sm font-medium text-neutral-900">
          {value}{unit ? ` ${unit}` : ''}
        </span>
        {score !== undefined && (
          <div className="w-16 h-2 bg-neutral-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-primary-600 transition-all"
              style={{ width: `${Math.min(score, 100)}%` }}
            />
          </div>
        )}
      </div>
    </div>
  );

  if (compact) {
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <p className="font-semibold text-neutral-900">Blueskeye AI Score</p>
          <div className={`text-2xl font-bold ${getScoreColor(analysis.overallScore)}`}>
            {analysis.overallScore}%
          </div>
        </div>

        {analysis.requiresIntervention && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-3 flex gap-2">
            <AlertCircle size={18} className="text-red-600 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-red-800">
              <p className="font-medium">Intervention Required</p>
              <p className="text-xs mt-1">Cognitive performance degradation detected</p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="bg-neutral-50 p-2 rounded">
            <p className="text-neutral-600">Eye Tracking</p>
            <p className="font-medium text-neutral-900">{analysis.eyeTracking.alertness}% Alert</p>
          </div>
          <div className="bg-neutral-50 p-2 rounded">
            <p className="text-neutral-600">Stress Level</p>
            <p className="font-medium text-neutral-900">{analysis.voiceAnalysis.stress}</p>
          </div>
          <div className="bg-neutral-50 p-2 rounded">
            <p className="text-neutral-600">Cognition</p>
            <p className="font-medium text-neutral-900">{analysis.cognitiveAssessment.performanceIndex}%</p>
          </div>
          <div className="bg-neutral-50 p-2 rounded">
            <p className="text-neutral-600">Mood</p>
            <p className="font-medium text-neutral-900">{analysis.microExpressions.emotionalState}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <Card title="Blueskeye AI Analysis" subtitle="Real-time cognitive assessment">
      <div className="space-y-6">
        {/* Overall Score */}
        <div className={`p-4 rounded-lg ${getScoreBgColor(analysis.overallScore)}`}>
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold text-neutral-900">Overall Assessment</h3>
            <div className={`text-3xl font-bold ${getScoreColor(analysis.overallScore)}`}>
              {analysis.overallScore}%
            </div>
          </div>
          <p className="text-sm text-neutral-700">
            {analysis.overallScore >= 80
              ? 'Pilot is performing optimally with high alertness'
              : analysis.overallScore >= 60
              ? 'Pilot shows moderate fatigue - monitor closely'
              : 'Critical fatigue indicators - intervention recommended'}
          </p>
        </div>

        {/* Intervention Alert */}
        {analysis.requiresIntervention && (
          <div className="bg-red-50 border-2 border-red-300 rounded-lg p-4">
            <div className="flex gap-3">
              <AlertCircle size={24} className="text-red-600 flex-shrink-0" />
              <div>
                <h4 className="font-bold text-red-800 mb-1">Intervention Alert</h4>
                <p className="text-sm text-red-700">
                  Cognitive performance degradation detected. Immediate action recommended.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Metrics Grid */}
        <div className="grid md:grid-cols-2 gap-4">
          {/* Eye Tracking */}
          <div className="bg-neutral-50 p-4 rounded-lg border border-neutral-200">
            <div className="flex items-center gap-2 mb-3">
              <Eye size={18} className="text-primary-600" />
              <h4 className="font-semibold text-neutral-900">Eye Tracking</h4>
              {getStatusIcon(analysis.eyeTracking.status)}
            </div>
            <MetricRow label="Status" value={analysis.eyeTracking.status} />
            <MetricRow label="Alertness" value={analysis.eyeTracking.alertness} unit="%" score={analysis.eyeTracking.alertness} />
            <MetricRow label="Eye Closures" value={analysis.eyeTracking.eyeClosureEvents} />
            <MetricRow label="Fixation Quality" value={analysis.eyeTracking.fixationQuality} unit="%" score={analysis.eyeTracking.fixationQuality} />
          </div>

          {/* Microexpressions */}
          <div className="bg-neutral-50 p-4 rounded-lg border border-neutral-200">
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle size={18} className="text-amber-600" />
              <h4 className="font-semibold text-neutral-900">Microexpressions</h4>
              {getStatusIcon(analysis.microExpressions.status)}
            </div>
            <MetricRow label="Status" value={analysis.microExpressions.status} />
            <MetricRow label="Emotional State" value={analysis.microExpressions.emotionalState} />
            <MetricRow label="Confidence" value={analysis.microExpressions.confidence} unit="%" score={analysis.microExpressions.confidence} />
          </div>

          {/* Voice Analysis */}
          <div className="bg-neutral-50 p-4 rounded-lg border border-neutral-200">
            <div className="flex items-center gap-2 mb-3">
              <Volume2 size={18} className="text-blue-600" />
              <h4 className="font-semibold text-neutral-900">Voice Analysis</h4>
            </div>
            <MetricRow label="Stress Level" value={analysis.voiceAnalysis.stress} />
            <MetricRow label="Clarity" value={analysis.voiceAnalysis.clarity} unit="%" score={analysis.voiceAnalysis.clarity} />
            <MetricRow label="Speech Rate" value={analysis.voiceAnalysis.speechRate} unit="wpm" />
            <MetricRow label="Tone" value={analysis.voiceAnalysis.tone} />
          </div>

          {/* Cognitive Assessment */}
          <div className="bg-neutral-50 p-4 rounded-lg border border-neutral-200">
            <div className="flex items-center gap-2 mb-3">
              <Brain size={18} className="text-purple-600" />
              <h4 className="font-semibold text-neutral-900">Cognitive Performance</h4>
            </div>
            <MetricRow label="Performance Index" value={analysis.cognitiveAssessment.performanceIndex} unit="%" score={analysis.cognitiveAssessment.performanceIndex} />
            <MetricRow label="Reaction Time" value={analysis.cognitiveAssessment.reactionTime} unit="ms" />
            <MetricRow label="Response Accuracy" value={analysis.cognitiveAssessment.responseAccuracy} unit="%" score={analysis.cognitiveAssessment.responseAccuracy} />
            <MetricRow label="Lapses" value={analysis.cognitiveAssessment.lapses} />
          </div>
        </div>

        {/* Recommendations */}
        {showRecommendations && analysis.recommendations.length > 0 && (
          <div className="border-t border-neutral-200 pt-4">
            <h4 className="font-semibold text-neutral-900 mb-3 flex items-center gap-2">
              <TrendingUp size={18} />
              AI Recommendations
            </h4>
            <ul className="space-y-2">
              {analysis.recommendations.map((rec, idx) => (
                <li key={idx} className="flex gap-2 text-sm text-neutral-700">
                  <span className="text-primary-600 font-bold">→</span>
                  <span>{rec}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Timestamp */}
        <div className="text-xs text-neutral-500 border-t border-neutral-200 pt-3">
          Last analyzed: {new Date(analysis.timestamp).toLocaleTimeString()}
        </div>
      </div>
    </Card>
  );
};

export default BlueskeyeAIPanel;
