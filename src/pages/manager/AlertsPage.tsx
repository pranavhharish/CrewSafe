import React, { useState, useEffect } from 'react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import {
  AlertCircle,
  CheckCircle,
  Clock,
  Search,
  Download,
  AlertTriangle,
  Activity,
  Zap,
  ChevronDown,
  ChevronUp,
  Eye,
} from 'lucide-react';
import type { Alert } from '../../types';

interface QueuedAlert extends Omit<Alert, 'severity'> {
  pilotName?: string;
  flightNumber?: string;
  phase?: 'pre_flight' | 'in_flight' | 'post_flight';
  category?: 'fit_check_failure' | 'metric_degradation' | 'blueskeye_ai' | 'system_alert';
  details?: Record<string, unknown>;
  severity: 'critical' | 'high' | 'medium' | 'low';
}

interface AlertStats {
  total: number;
  critical: number;
  high: number;
  medium: number;
  low: number;
  unresolved: number;
  byPhase: {
    pre_flight: number;
    in_flight: number;
    post_flight: number;
  };
  byCategory: {
    fit_check_failure: number;
    metric_degradation: number;
    blueskeye_ai: number;
    system_alert: number;
  };
}

const AlertsPage: React.FC = () => {
  const [allAlerts, setAllAlerts] = useState<QueuedAlert[]>([]);
  const [filteredAlerts, setFilteredAlerts] = useState<QueuedAlert[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [severityFilter, setSeverityFilter] = useState<'all' | 'critical' | 'high' | 'medium' | 'low'>('all');
  const [phaseFilter, setPhaseFilter] = useState<'all' | 'pre_flight' | 'in_flight' | 'post_flight'>('all');
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'fit_check_failure' | 'metric_degradation' | 'blueskeye_ai' | 'system_alert'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'unresolved' | 'resolved'>('all');
  const [expandedAlertId, setExpandedAlertId] = useState<string | null>(null);
  const [stats, setStats] = useState<AlertStats>({
    total: 0,
    critical: 0,
    high: 0,
    medium: 0,
    low: 0,
    unresolved: 0,
    byPhase: { pre_flight: 0, in_flight: 0, post_flight: 0 },
    byCategory: { fit_check_failure: 0, metric_degradation: 0, blueskeye_ai: 0, system_alert: 0 },
  });

  // Initialize with mock data for all alert types
  useEffect(() => {
    const mockAlerts: QueuedAlert[] = [
      // Pre-flight fit check failures
      {
        id: 'A001',
        type: 'critical',
        severity: 'critical',
        title: 'Pre-Flight Fit Check Failed',
        message: 'Pilot John Smith failed pre-flight fitness assessment on Flight AA100',
        timestamp: new Date(Date.now() - 3600000).toISOString(),
        acknowledged: false,
        pilotName: 'John Smith',
        flightNumber: 'AA100',
        phase: 'pre_flight',
        category: 'fit_check_failure',
        impact: 'Flight cannot proceed without alternative crew',
        recommendations: [
          'Assign backup pilot',
          'Notify crew scheduling',
          'Update flight manifest',
          'Contact passengers if delayed'
        ],
        details: {
          fitCheckScore: 'NOT_FIT',
          factors: {
            sleep: 'Insufficient (3.5 hours)',
            circadian: 'Misaligned (5 hour timezone change)',
            workload: 'High (4 flights in 24 hours)'
          },
          blueskeyeScore: 45,
          cognitivePerformance: 'Below normal'
        }
      },
      {
        id: 'A002',
        type: 'critical',
        severity: 'critical',
        title: 'Pre-Flight Cognitive Test Failed',
        message: 'Pilot Michael Johnson showed poor cognitive performance in reaction time test',
        timestamp: new Date(Date.now() - 2700000).toISOString(),
        acknowledged: false,
        pilotName: 'Michael Johnson',
        flightNumber: 'UA205',
        phase: 'pre_flight',
        category: 'fit_check_failure',
        impact: 'Flight delayed pending medical review',
        recommendations: [
          'Immediate flight surgeon evaluation',
          'Request 2 hour rest period',
          'Retest cognitive function',
          'Monitor vital signs'
        ],
        details: {
          reactionTime: '450ms (baseline: 300ms)',
          accuracy: '78% (baseline: 95%)',
          lapses: 3,
          recommendation: 'Medical evaluation required'
        }
      },
      {
        id: 'A003',
        type: 'warning',
        severity: 'high',
        title: 'Borderline Fit Check - Caution Status',
        message: 'Pilot Sarah Davis in CAUTION status - proceed with enhanced monitoring',
        timestamp: new Date(Date.now() - 1800000).toISOString(),
        acknowledged: true,
        pilotName: 'Sarah Davis',
        flightNumber: 'DL150',
        phase: 'pre_flight',
        category: 'fit_check_failure',
        impact: 'Flight can proceed with crew monitoring',
        recommendations: [
          'Assign experienced co-pilot',
          'Plan en-route rest break',
          'Increase monitoring frequency',
          'Have relief crew on standby'
        ],
        details: {
          fitCheckScore: 'CAUTION',
          mainConcern: 'Elevated stress levels',
          stressIndex: 7.2,
          recoveryScore: 62
        }
      },

      // In-flight metric degradation
      {
        id: 'A004',
        type: 'warning',
        severity: 'high',
        title: 'Heart Rate Elevation During Flight',
        message: 'Pilot showing sustained elevated heart rate (>100 bpm) during cruise phase',
        timestamp: new Date(Date.now() - 1200000).toISOString(),
        acknowledged: false,
        pilotName: 'James Wilson',
        flightNumber: 'AA100',
        phase: 'in_flight',
        category: 'metric_degradation',
        impact: 'Potential stress or health issue - requires monitoring',
        recommendations: [
          'Monitor vital signs every 5 minutes',
          'Assess co-pilot capability to take over',
          'Prepare diversion airport info',
          'Contact aviation medical officer',
          'Consider descending to lower altitude'
        ],
        details: {
          currentHeartRate: 105,
          baseline: 72,
          duration: '45 minutes',
          hrv: 'Declining trend',
          stressLevel: 'elevated'
        }
      },
      {
        id: 'A005',
        type: 'warning',
        severity: 'high',
        title: 'Oxygen Saturation Below Threshold',
        message: 'Pilot oxygen saturation dropped to 94% - monitoring cabin pressure',
        timestamp: new Date(Date.now() - 900000).toISOString(),
        acknowledged: true,
        pilotName: 'James Wilson',
        flightNumber: 'AA100',
        phase: 'in_flight',
        category: 'metric_degradation',
        impact: 'Potential cabin pressure issue or health concern',
        recommendations: [
          'Check cabin pressurization system',
          'Increase oxygen flow',
          'Monitor trend closely',
          'Be prepared for emergency descent'
        ],
        details: {
          currentO2: 94,
          threshold: 95,
          cabinAltitude: 8200,
          trend: 'Stable'
        }
      },
      {
        id: 'A006',
        type: 'info',
        severity: 'medium',
        title: 'HRV Declining - Fatigue Trend',
        message: 'Heart Rate Variability showing declining trend indicating increasing fatigue',
        timestamp: new Date(Date.now() - 600000).toISOString(),
        acknowledged: false,
        pilotName: 'James Wilson',
        flightNumber: 'AA100',
        phase: 'in_flight',
        category: 'metric_degradation',
        impact: 'Early fatigue indicator - preventive action recommended',
        recommendations: [
          'Increase hydration',
          'Take brief rest break',
          'Reduce cognitive workload',
          'Apply fatigue countermeasures'
        ],
        details: {
          currentHRV: 38,
          baseline: 52,
          decline: '26%',
          trend: 'Declining for 30 minutes'
        }
      },

      // Blueskeye AI alerts
      {
        id: 'A007',
        type: 'warning',
        severity: 'critical',
        title: 'Blueskeye AI: Severe Fatigue Detected',
        message: 'AI detected significant eye closure patterns and reduced alertness',
        timestamp: new Date(Date.now() - 300000).toISOString(),
        acknowledged: false,
        pilotName: 'James Wilson',
        flightNumber: 'AA100',
        phase: 'in_flight',
        category: 'blueskeye_ai',
        impact: 'Immediate intervention required',
        recommendations: [
          'Activate fatigue countermeasures immediately',
          'Brief rest break or relief crew change',
          'Increase stimulation (cabin lighting, conversation)',
          'Consider landing at nearest suitable airport'
        ],
        details: {
          aiScore: 42,
          eyeClosureDuration: 285,
          eyeClosureEvents: 12,
          alertness: 35,
          recommendation: 'Intervention required'
        }
      },
      {
        id: 'A008',
        type: 'warning',
        severity: 'high',
        title: 'Blueskeye AI: Cognitive Decline',
        message: 'Reaction time and accuracy deteriorating beyond normal parameters',
        timestamp: new Date(Date.now() - 180000).toISOString(),
        acknowledged: false,
        pilotName: 'James Wilson',
        flightNumber: 'AA100',
        phase: 'in_flight',
        category: 'blueskeye_ai',
        impact: 'Performance degradation - enhanced monitoring needed',
        recommendations: [
          'Simplify radio communications',
          'Brief co-pilot on situation',
          'Increase spacing from other aircraft',
          'Request less complex routing'
        ],
        details: {
          performanceIndex: 58,
          reactionTime: 520,
          accuracy: 82,
          trend: 'Declining'
        }
      },
      {
        id: 'A009',
        type: 'info',
        severity: 'medium',
        title: 'Blueskeye AI: Stress Level Elevated',
        message: 'Voice analysis indicates elevated stress levels detected',
        timestamp: new Date(Date.now() - 60000).toISOString(),
        acknowledged: false,
        pilotName: 'James Wilson',
        flightNumber: 'AA100',
        phase: 'in_flight',
        category: 'blueskeye_ai',
        impact: 'Monitor for stress-related performance issues',
        recommendations: [
          'Provide reassurance and support',
          'Reduce unnecessary task complexity',
          'Use positive reinforcement',
          'Monitor closely for changes'
        ],
        details: {
          voiceStress: 'High',
          clarity: 78,
          speechRate: 125,
          tone: 'Fluctuating'
        }
      },

      // Post-flight analysis alerts
      {
        id: 'A010',
        type: 'info',
        severity: 'medium',
        title: 'Post-Flight Analysis: Extended Fatigue Period',
        message: 'Flight UA205 post-flight analysis shows pilot experienced significant fatigue during cruise',
        timestamp: new Date(Date.now() - 7200000).toISOString(),
        acknowledged: true,
        pilotName: 'Robert Chen',
        flightNumber: 'UA205',
        phase: 'post_flight',
        category: 'metric_degradation',
        impact: 'Learning opportunity - fatigue management coaching',
        recommendations: [
          'Schedule fatigue awareness training',
          'Review pre-flight preparation protocols',
          'Assess sleep schedule for next duty',
          'Document in pilot training file'
        ],
        details: {
          flightDuration: '4.5 hours',
          fatigueScore: 'Started at 72, declined to 45',
          peakFatigueTime: 'Hour 3-4',
          recoveryTime: '8 hours required before next duty'
        }
      },
      {
        id: 'A011',
        type: 'info',
        severity: 'low',
        title: 'Post-Flight: Excellent Performance',
        message: 'Flight DL150 pilot maintained optimal performance throughout flight',
        timestamp: new Date(Date.now() - 5400000).toISOString(),
        acknowledged: false,
        pilotName: 'Sarah Davis',
        flightNumber: 'DL150',
        phase: 'post_flight',
        category: 'system_alert',
        impact: 'Positive performance record',
        recommendations: [
          'Acknowledge excellent performance',
          'Consider for training role',
          'Review techniques with other pilots'
        ],
        details: {
          overallPerformance: 'Excellent',
          avgFatigueScore: 78,
          avgCognitiveIndex: 89,
          crewFeedback: 'Exceptional crew resource management'
        }
      },
      {
        id: 'A012',
        type: 'info',
        severity: 'low',
        title: 'Post-Flight: Recovery Metrics Normal',
        message: 'Flight AA100 post-flight metrics show normal recovery within expected parameters',
        timestamp: new Date(Date.now() - 3600000).toISOString(),
        acknowledged: false,
        pilotName: 'John Smith',
        flightNumber: 'AA100',
        phase: 'post_flight',
        category: 'system_alert',
        impact: 'Pilot cleared for next duty with standard rest',
        recommendations: [
          'Standard 12-hour rest period adequate',
          'No medical follow-up needed',
          'Normal duty assignment approved'
        ],
        details: {
          restRequired: '12 hours',
          fitForDuty: true,
          medicalClearance: 'Approved'
        }
      }
    ];

    setAllAlerts(mockAlerts);
    applyFilters(mockAlerts, searchTerm, severityFilter, phaseFilter, categoryFilter, statusFilter);
    calculateStats(mockAlerts);
  }, []);

  const calculateStats = (alerts: QueuedAlert[]) => {
    const newStats: AlertStats = {
      total: alerts.length,
      critical: alerts.filter(a => a.severity === 'critical').length,
      high: alerts.filter(a => a.severity === 'high').length,
      medium: alerts.filter(a => a.severity === 'medium').length,
      low: alerts.filter(a => a.severity === 'low').length,
      unresolved: alerts.filter(a => !a.acknowledged).length,
      byPhase: {
        pre_flight: alerts.filter(a => a.phase === 'pre_flight').length,
        in_flight: alerts.filter(a => a.phase === 'in_flight').length,
        post_flight: alerts.filter(a => a.phase === 'post_flight').length,
      },
      byCategory: {
        fit_check_failure: alerts.filter(a => a.category === 'fit_check_failure').length,
        metric_degradation: alerts.filter(a => a.category === 'metric_degradation').length,
        blueskeye_ai: alerts.filter(a => a.category === 'blueskeye_ai').length,
        system_alert: alerts.filter(a => a.category === 'system_alert').length,
      },
    };
    setStats(newStats);
  };

  const applyFilters = (
    alerts: QueuedAlert[],
    search: string,
    severity: string,
    phase: string,
    category: string,
    status: string
  ) => {
    let filtered = alerts;

    if (search) {
      const searchLower = search.toLowerCase();
      filtered = filtered.filter(
        a =>
          a.title.toLowerCase().includes(searchLower) ||
          a.message.toLowerCase().includes(searchLower) ||
          a.pilotName?.toLowerCase().includes(searchLower) ||
          a.flightNumber?.toLowerCase().includes(searchLower)
      );
    }

    if (severity !== 'all') {
      filtered = filtered.filter(a => a.severity === severity);
    }

    if (phase !== 'all') {
      filtered = filtered.filter(a => a.phase === phase);
    }

    if (category !== 'all') {
      filtered = filtered.filter(a => a.category === category);
    }

    if (status === 'unresolved') {
      filtered = filtered.filter(a => !a.acknowledged);
    } else if (status === 'resolved') {
      filtered = filtered.filter(a => a.acknowledged);
    }

    setFilteredAlerts(filtered.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()));
  };

  const handleFilterChange = (type: string, value: string) => {
    switch (type) {
      case 'severity':
        setSeverityFilter(value as any);
        applyFilters(allAlerts, searchTerm, value, phaseFilter, categoryFilter, statusFilter);
        break;
      case 'phase':
        setPhaseFilter(value as any);
        applyFilters(allAlerts, searchTerm, severityFilter, value, categoryFilter, statusFilter);
        break;
      case 'category':
        setCategoryFilter(value as any);
        applyFilters(allAlerts, searchTerm, severityFilter, phaseFilter, value, statusFilter);
        break;
      case 'status':
        setStatusFilter(value as any);
        applyFilters(allAlerts, searchTerm, severityFilter, phaseFilter, categoryFilter, value);
        break;
    }
  };

  const handleSearch = (term: string) => {
    setSearchTerm(term);
    applyFilters(allAlerts, term, severityFilter, phaseFilter, categoryFilter, statusFilter);
  };

  const handleAcknowledge = (alertId: string) => {
    setAllAlerts(prev =>
      prev.map(a => (a.id === alertId ? { ...a, acknowledged: true } : a))
    );
    applyFilters(allAlerts, searchTerm, severityFilter, phaseFilter, categoryFilter, statusFilter);
  };

  const getSeverityColor = (severity: string): string => {
    switch (severity) {
      case 'critical':
        return 'border-red-400 bg-red-50';
      case 'high':
        return 'border-orange-400 bg-orange-50';
      case 'medium':
        return 'border-yellow-400 bg-yellow-50';
      default:
        return 'border-blue-400 bg-blue-50';
    }
  };

  const getSeverityBadge = (severity: string): string => {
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

  const getCategoryIcon = (category?: string) => {
    switch (category) {
      case 'fit_check_failure':
        return <AlertTriangle size={16} />;
      case 'metric_degradation':
        return <Activity size={16} />;
      case 'blueskeye_ai':
        return <Eye size={16} />;
      default:
        return <Zap size={16} />;
    }
  };

  const getPhaseColor = (phase?: string): string => {
    switch (phase) {
      case 'pre_flight':
        return 'bg-purple-100 text-purple-800';
      case 'in_flight':
        return 'bg-blue-100 text-blue-800';
      case 'post_flight':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-neutral-900 mb-2">Alert Management Center</h1>
        <p className="text-neutral-600">All queued alerts across pre-flight, in-flight, and post-flight operations</p>
      </div>

      {/* Stats Dashboard */}
      <div className="grid md:grid-cols-5 gap-4">
        <Card className="bg-gradient-to-br from-neutral-50 to-neutral-100">
          <div className="text-center">
            <p className="text-sm text-neutral-600 mb-1">Total Alerts</p>
            <p className="text-3xl font-bold text-neutral-900">{stats.total}</p>
          </div>
        </Card>
        <Card className="bg-gradient-to-br from-red-50 to-red-100">
          <div className="text-center">
            <p className="text-sm text-red-600 mb-1">Critical</p>
            <p className="text-3xl font-bold text-red-900">{stats.critical}</p>
          </div>
        </Card>
        <Card className="bg-gradient-to-br from-orange-50 to-orange-100">
          <div className="text-center">
            <p className="text-sm text-orange-600 mb-1">High</p>
            <p className="text-3xl font-bold text-orange-900">{stats.high}</p>
          </div>
        </Card>
        <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100">
          <div className="text-center">
            <p className="text-sm text-yellow-600 mb-1">Medium</p>
            <p className="text-3xl font-bold text-yellow-900">{stats.medium}</p>
          </div>
        </Card>
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100">
          <div className="text-center">
            <p className="text-sm text-blue-600 mb-1">Unresolved</p>
            <p className="text-3xl font-bold text-blue-900">{stats.unresolved}</p>
          </div>
        </Card>
      </div>

      {/* Phase and Category Statistics */}
      <div className="grid md:grid-cols-2 gap-4">
        <Card title="Alerts by Phase">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-neutral-600">Pre-Flight</span>
              <span className="font-medium text-neutral-900">{stats.byPhase.pre_flight}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-neutral-600">In-Flight</span>
              <span className="font-medium text-neutral-900">{stats.byPhase.in_flight}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-neutral-600">Post-Flight</span>
              <span className="font-medium text-neutral-900">{stats.byPhase.post_flight}</span>
            </div>
          </div>
        </Card>

        <Card title="Alerts by Category">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-neutral-600">Fit Check Failures</span>
              <span className="font-medium text-neutral-900">{stats.byCategory.fit_check_failure}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-neutral-600">Metric Degradation</span>
              <span className="font-medium text-neutral-900">{stats.byCategory.metric_degradation}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-neutral-600">Blueskeye AI</span>
              <span className="font-medium text-neutral-900">{stats.byCategory.blueskeye_ai}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-neutral-600">System Alerts</span>
              <span className="font-medium text-neutral-900">{stats.byCategory.system_alert}</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card title="Search & Filters">
        <div className="space-y-4">
          {/* Search */}
          <div className="relative">
            <Search size={20} className="absolute left-3 top-3 text-neutral-400" />
            <input
              type="text"
              placeholder="Search by pilot name, flight number, or alert message..."
              value={searchTerm}
              onChange={e => handleSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500"
            />
          </div>

          {/* Filter Buttons */}
          <div className="grid md:grid-cols-4 gap-3">
            {/* Severity Filter */}
            <div>
              <label className="text-xs font-medium text-neutral-700 block mb-2">Severity</label>
              <select
                value={severityFilter}
                onChange={e => handleFilterChange('severity', e.target.value)}
                className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-lg"
              >
                <option value="all">All</option>
                <option value="critical">Critical</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
            </div>

            {/* Phase Filter */}
            <div>
              <label className="text-xs font-medium text-neutral-700 block mb-2">Phase</label>
              <select
                value={phaseFilter}
                onChange={e => handleFilterChange('phase', e.target.value)}
                className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-lg"
              >
                <option value="all">All</option>
                <option value="pre_flight">Pre-Flight</option>
                <option value="in_flight">In-Flight</option>
                <option value="post_flight">Post-Flight</option>
              </select>
            </div>

            {/* Category Filter */}
            <div>
              <label className="text-xs font-medium text-neutral-700 block mb-2">Category</label>
              <select
                value={categoryFilter}
                onChange={e => handleFilterChange('category', e.target.value)}
                className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-lg"
              >
                <option value="all">All</option>
                <option value="fit_check_failure">Fit Check Failure</option>
                <option value="metric_degradation">Metric Degradation</option>
                <option value="blueskeye_ai">Blueskeye AI</option>
                <option value="system_alert">System Alert</option>
              </select>
            </div>

            {/* Status Filter */}
            <div>
              <label className="text-xs font-medium text-neutral-700 block mb-2">Status</label>
              <select
                value={statusFilter}
                onChange={e => handleFilterChange('status', e.target.value)}
                className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-lg"
              >
                <option value="all">All</option>
                <option value="unresolved">Unresolved</option>
                <option value="resolved">Resolved</option>
              </select>
            </div>
          </div>
        </div>
      </Card>

      {/* Results Info */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-neutral-600">
          Showing {filteredAlerts.length} of {allAlerts.length} alerts
        </p>
        <Button variant="secondary" size="sm">
          <Download size={16} />
          Export Report
        </Button>
      </div>

      {/* Alerts Queue */}
      <div className="space-y-3 max-h-[800px] overflow-y-auto">
        {filteredAlerts.length === 0 ? (
          <Card>
            <div className="text-center py-8">
              <CheckCircle size={48} className="mx-auto text-green-600 mb-2" />
              <p className="text-neutral-600">No alerts match your filters</p>
            </div>
          </Card>
        ) : (
          filteredAlerts.map(alert => (
            <div
              key={alert.id}
              className="cursor-pointer transition-all"
              onClick={() => setExpandedAlertId(expandedAlertId === alert.id ? null : alert.id)}
            >
            <Card
              className={`border-l-4 transition-all hover:shadow-md ${getSeverityColor(alert.severity)}`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3 flex-1">
                  <div className="mt-1 text-neutral-500">{getCategoryIcon(alert.category)}</div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-neutral-900">{alert.title}</h3>
                      <span className={`text-xs font-semibold px-2 py-1 rounded ${getSeverityBadge(alert.severity)}`}>
                        {alert.severity.toUpperCase()}
                      </span>
                      <span className={`text-xs font-semibold px-2 py-1 rounded ${getPhaseColor(alert.phase)}`}>
                        {alert.phase?.replace('_', ' ').toUpperCase()}
                      </span>
                    </div>
                    <p className="text-sm text-neutral-700 mb-2">{alert.message}</p>
                    <div className="text-xs text-neutral-600 flex gap-4">
                      {alert.pilotName && <span>👤 {alert.pilotName}</span>}
                      {alert.flightNumber && <span>✈️ {alert.flightNumber}</span>}
                      <span className="flex items-center gap-1">
                        <Clock size={14} />
                        {new Date(alert.timestamp).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  {alert.acknowledged ? (
                    <CheckCircle size={20} className="text-green-600" />
                  ) : (
                    <AlertCircle size={20} className="text-orange-600" />
                  )}
                  {expandedAlertId === alert.id ? (
                    <ChevronUp size={20} className="text-neutral-500" />
                  ) : (
                    <ChevronDown size={20} className="text-neutral-500" />
                  )}
                </div>
              </div>

              {/* Expanded Details */}
              {expandedAlertId === alert.id && (
                <div className="mt-4 pt-4 border-t border-current border-opacity-20 space-y-3">
                  {alert.impact && (
                    <div className="bg-white/50 p-3 rounded">
                      <p className="text-xs font-medium text-neutral-700 mb-1">Impact</p>
                      <p className="text-sm text-neutral-700">{alert.impact}</p>
                    </div>
                  )}

                  {alert.recommendations && alert.recommendations.length > 0 && (
                    <div className="bg-white/50 p-3 rounded">
                      <p className="text-xs font-medium text-neutral-700 mb-2">Recommended Actions</p>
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

                  {alert.details && Object.keys(alert.details).length > 0 && (
                    <div className="bg-white/50 p-3 rounded">
                      <p className="text-xs font-medium text-neutral-700 mb-2">Technical Details</p>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        {Object.entries(alert.details || {}).map(([key, value]) => {
                          if (typeof value === 'object' && value !== null) {
                            return (
                              <div key={key} className="col-span-2">
                                <p className="font-medium text-neutral-800">{key}:</p>
                                {typeof value === 'object' && value !== null && (
                                  <ul className="ml-2 text-neutral-700">
                                    {Object.entries(value as Record<string, unknown>).map(([k, v]) => (
                                      <li key={k}>{k}: {String(v)}</li>
                                    ))}
                                  </ul>
                                )}
                              </div>
                            );
                          }
                          return (
                            <div key={key}>
                              <p className="text-neutral-600">{key}:</p>
                              <p className="font-medium text-neutral-900">{String(value)}</p>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex gap-2 pt-2">
                    {!alert.acknowledged && (
                      <div onClick={(e: React.MouseEvent<HTMLDivElement>) => {
                        e.stopPropagation();
                        handleAcknowledge(alert.id);
                      }}>
                        <Button variant="primary" size="sm">
                          <CheckCircle size={16} />
                          Acknowledge Alert
                        </Button>
                      </div>
                    )}
                    <Button variant="secondary" size="sm">
                      <Download size={16} />
                      Export Alert
                    </Button>
                  </div>
                </div>
              )}
            </Card>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AlertsPage;
