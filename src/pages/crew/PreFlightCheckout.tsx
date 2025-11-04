import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import Alert from '../../components/common/Alert';
import { ChevronRight, ChevronLeft, CheckCircle } from 'lucide-react';
import type { PreFlightCheckout as PreFlightCheckoutType } from '../../types';
import { api } from '../../lib/api';
import { simulateCognitiveTest } from '../../lib/fatigueCalculator';

const PreFlightCheckout: React.FC = () => {
  const navigate = useNavigate();
  const { flightNumber } = useParams();
  const [currentStep, setCurrentStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    sleepReport: {
      source: 'manual' as const,
      totalSleep: 7,
      deep: 2,
      rem: 1.5,
      light: 3.5,
      quality: 4,
      bedtime: '22:30',
      waketime: '06:00',
      manualOverride: false,
    },
    selfAssessment: {
      sleepinessScale: 2,
      symptoms: [] as string[],
    },
    blueskeyeScan: {
      score: 85,
      eyeTracking: 'normal' as 'normal' | 'abnormal',
      microExpressions: 'normal' as 'normal' | 'abnormal',
      voiceStress: 'low' as 'low' | 'medium' | 'high',
      responseTime: 'good' as 'good' | 'fair' | 'poor',
    },
    cognitiveTest: {
      averageRT: 380,
      baseline: 400,
      performance: 'normal' as const,
      lapses: 0,
    },
  });

  const steps = [
    { title: 'Sleep Report', description: 'Your sleep data' },
    { title: 'Self-Assessment', description: 'Sleepiness scale' },
    { title: 'Blueskeye Scan', description: 'Biometric scan' },
    { title: 'Cognitive Test', description: 'Reaction time test' },
    { title: 'Review & Submit', description: 'Confirm checkout' },
  ];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      // Simulate cognitive test
      const cogTest = simulateCognitiveTest();

      const checkout: PreFlightCheckoutType = {
        id: `PFC-${Date.now()}`,
        pilotId: 'P12345',
        flightNumber: flightNumber || 'UNKNOWN',
        timestamp: new Date().toISOString(),
        steps: {
          sleepReport: formData.sleepReport,
          selfAssessment: formData.selfAssessment,
          blueskeyeScan: formData.blueskeyeScan,
          cognitiveTest: {
            ...cogTest,
            baseline: formData.cognitiveTest.baseline,
          },
        },
        finalScore: 78,
        status: 'FIT',
        advisories: [],
        confirmed: true,
      };

      await api.submitPreFlightCheckout(checkout);

      // Success
      navigate('/crew/dashboard', {
        state: { message: 'Pre-flight checkout completed successfully!' }
      });
    } catch (error) {
      console.error('Checkout submission failed', error);
    } finally {
      setSubmitting(false);
    }
  };

  const symptomOptions = [
    'Excessive Fatigue',
    'Headache',
    'Dizziness',
    'Difficulty Concentrating',
    'Mood Changes',
  ];

  const toggleSymptom = (symptom: string) => {
    const updated = formData.selfAssessment.symptoms.includes(symptom)
      ? formData.selfAssessment.symptoms.filter(s => s !== symptom)
      : [...formData.selfAssessment.symptoms, symptom];

    setFormData({
      ...formData,
      selfAssessment: { ...formData.selfAssessment, symptoms: updated }
    });
  };

  return (
    <div className="container-primary py-6">
      {/* Progress bar */}
      <div className="mb-8">
        <div className="flex justify-between mb-4">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className={`flex-1 text-center ${
                idx <= currentStep ? 'text-primary-600' : 'text-neutral-400'
              }`}
            >
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-2 ${
                  idx < currentStep
                    ? 'bg-green-600 text-white'
                    : idx === currentStep
                    ? 'bg-primary-600 text-white'
                    : 'bg-neutral-200 text-neutral-600'
                }`}
              >
                {idx < currentStep ? <CheckCircle size={20} /> : idx + 1}
              </div>
              <p className="text-sm font-medium">{step.title}</p>
            </div>
          ))}
        </div>
        {/* Progress line */}
        <div className="w-full bg-neutral-200 h-1 rounded-full">
          <div
            className="bg-primary-600 h-1 rounded-full transition-all"
            style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Step content */}
      <Card title={`Step ${currentStep + 1}: ${steps[currentStep].title}`} padding="lg">
        <div className="space-y-6">
          {currentStep === 0 && (
            // Sleep Report
            <div className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <Input
                  label="Total Sleep (hours)"
                  type="number"
                  step="0.5"
                  min="0"
                  max="24"
                  value={formData.sleepReport.totalSleep}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      sleepReport: {
                        ...formData.sleepReport,
                        totalSleep: parseFloat(e.target.value),
                      },
                    })
                  }
                />
                <Input
                  label="Sleep Quality (1-5)"
                  type="number"
                  min="1"
                  max="5"
                  value={formData.sleepReport.quality}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      sleepReport: {
                        ...formData.sleepReport,
                        quality: parseInt(e.target.value),
                      },
                    })
                  }
                />
                <Input
                  label="Deep Sleep (hours)"
                  type="number"
                  step="0.5"
                  value={formData.sleepReport.deep}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      sleepReport: {
                        ...formData.sleepReport,
                        deep: parseFloat(e.target.value),
                      },
                    })
                  }
                />
                <Input
                  label="REM Sleep (hours)"
                  type="number"
                  step="0.5"
                  value={formData.sleepReport.rem}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      sleepReport: {
                        ...formData.sleepReport,
                        rem: parseFloat(e.target.value),
                      },
                    })
                  }
                />
              </div>
              <Alert
                type="info"
                message="Recommended sleep duration is 7-9 hours for crew members. Ensure adequate rest before duty."
              />
            </div>
          )}

          {currentStep === 1 && (
            // Self-Assessment
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  Sleepiness Scale (Karolinska, 1-9)
                </label>
                <div className="flex items-center gap-4">
                  <input
                    type="range"
                    min="1"
                    max="9"
                    value={formData.selfAssessment.sleepinessScale}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        selfAssessment: {
                          ...formData.selfAssessment,
                          sleepinessScale: parseInt(e.target.value),
                        },
                      })
                    }
                    className="flex-1"
                  />
                  <span className="text-2xl font-bold text-primary-600 w-12">
                    {formData.selfAssessment.sleepinessScale}
                  </span>
                </div>
                <div className="flex justify-between text-xs text-neutral-500 mt-2">
                  <span>Extremely Alert (1)</span>
                  <span>Extremely Sleepy (9)</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-3">
                  Symptoms (Select any that apply)
                </label>
                <div className="space-y-2">
                  {symptomOptions.map((symptom) => (
                    <label key={symptom} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.selfAssessment.symptoms.includes(symptom)}
                        onChange={() => toggleSymptom(symptom)}
                        className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
                      />
                      <span className="text-sm text-neutral-700">{symptom}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}

          {currentStep === 2 && (
            // Blueskeye Scan
            <div className="space-y-4">
              <Alert
                type="info"
                message="Blueskeye scan measures eye tracking, micro-expressions, and voice stress to detect fatigue indicators."
              />
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">
                    Eye Tracking
                  </label>
                  <select
                    value={formData.blueskeyeScan.eyeTracking}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        blueskeyeScan: {
                          ...formData.blueskeyeScan,
                          eyeTracking: e.target.value as 'normal' | 'abnormal',
                        },
                      })
                    }
                    className="input-base"
                  >
                    <option value="normal">Normal</option>
                    <option value="abnormal">Abnormal</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">
                    Micro-Expressions
                  </label>
                  <select
                    value={formData.blueskeyeScan.microExpressions}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        blueskeyeScan: {
                          ...formData.blueskeyeScan,
                          microExpressions: e.target.value as 'normal' | 'abnormal',
                        },
                      })
                    }
                    className="input-base"
                  >
                    <option value="normal">Normal</option>
                    <option value="abnormal">Abnormal</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">
                    Voice Stress
                  </label>
                  <select
                    value={formData.blueskeyeScan.voiceStress}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        blueskeyeScan: {
                          ...formData.blueskeyeScan,
                          voiceStress: e.target.value as 'low' | 'medium' | 'high',
                        },
                      })
                    }
                    className="input-base"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">
                    Response Time
                  </label>
                  <select
                    value={formData.blueskeyeScan.responseTime}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        blueskeyeScan: {
                          ...formData.blueskeyeScan,
                          responseTime: e.target.value as 'good' | 'fair' | 'poor',
                        },
                      })
                    }
                    className="input-base"
                  >
                    <option value="good">Good</option>
                    <option value="fair">Fair</option>
                    <option value="poor">Poor</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {currentStep === 3 && (
            // Cognitive Test
            <div className="space-y-4">
              <Alert
                type="info"
                message="Complete the cognitive reaction time test. This measures your alertness and cognitive performance."
              />
              <div className="bg-primary-50 p-6 rounded-lg text-center">
                <p className="text-sm text-neutral-600 mb-4">
                  In the test, click as quickly as possible when the screen flashes
                </p>
                <Button variant="primary" size="lg">
                  Start Cognitive Test
                </Button>
              </div>
              <div className="grid md:grid-cols-2 gap-4 mt-6">
                <Card>
                  <div>
                    <p className="text-sm text-neutral-600">Average Reaction Time</p>
                    <p className="text-2xl font-bold text-primary-600">
                      {formData.cognitiveTest.averageRT}ms
                    </p>
                  </div>
                </Card>
                <Card>
                  <div>
                    <p className="text-sm text-neutral-600">Lapses</p>
                    <p className="text-2xl font-bold text-primary-600">
                      {formData.cognitiveTest.lapses}
                    </p>
                  </div>
                </Card>
              </div>
            </div>
          )}

          {currentStep === 4 && (
            // Review & Submit
            <div className="space-y-4">
              <Alert type="success" message="Pre-flight checkout complete. Please confirm to submit." />
              <div className="space-y-3">
                <Card>
                  <div className="flex justify-between">
                    <span className="text-sm font-medium text-neutral-700">Total Sleep</span>
                    <span className="font-semibold">{formData.sleepReport.totalSleep}h</span>
                  </div>
                </Card>
                <Card>
                  <div className="flex justify-between">
                    <span className="text-sm font-medium text-neutral-700">Sleep Quality</span>
                    <span className="font-semibold">{formData.sleepReport.quality}/5</span>
                  </div>
                </Card>
                <Card>
                  <div className="flex justify-between">
                    <span className="text-sm font-medium text-neutral-700">Sleepiness Scale</span>
                    <span className="font-semibold">{formData.selfAssessment.sleepinessScale}/9</span>
                  </div>
                </Card>
                <Card>
                  <div className="flex justify-between">
                    <span className="text-sm font-medium text-neutral-700">Blueskeye Score</span>
                    <span className="font-semibold">{formData.blueskeyeScan.score}</span>
                  </div>
                </Card>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input type="checkbox" className="mt-1" required />
                  <span className="text-sm text-neutral-700">
                    I certify that all information provided is accurate and I am fit for duty on
                    flight {flightNumber}
                  </span>
                </label>
              </div>
            </div>
          )}
        </div>

        {/* Navigation buttons */}
        <div className="flex justify-between mt-8 pt-6 border-t border-neutral-200">
          <Button
            variant="secondary"
            onClick={handleBack}
            disabled={currentStep === 0}
            icon={<ChevronLeft size={18} />}
          >
            Back
          </Button>

          {currentStep === steps.length - 1 ? (
            <Button
              variant="primary"
              onClick={handleSubmit}
              loading={submitting}
              icon={<CheckCircle size={18} />}
            >
              Submit Checkout
            </Button>
          ) : (
            <Button
              variant="primary"
              onClick={handleNext}
              icon={<ChevronRight size={18} />}
            >
              Next
            </Button>
          )}
        </div>
      </Card>
    </div>
  );
};

export default PreFlightCheckout;
