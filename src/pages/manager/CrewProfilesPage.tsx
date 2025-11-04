import React, { useState } from 'react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import {
  User,
  Search,
  AlertCircle,
  CheckCircle,
  TrendingDown,
  Mail,
  Phone,
} from 'lucide-react';
import { getManagerStatusFromScore, getStatusColor, FATIGUE_THRESHOLDS } from '../../lib/fatigueThresholds';

interface CrewMember {
  id: string;
  name: string;
  pilotNumber: string;
  email: string;
  phone: string;
  status: 'fit' | 'marginal' | 'unfit';
  fatigueScore: number;
  basesLocation: string;
  certifications: string[];
  flightsThisMonth: number;
  hoursThisMonth: number;
  lastCheckout: string;
}

const CrewProfilesPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'fit' | 'marginal' | 'unfit'>('all');
  const [selectedCrew, setSelectedCrew] = useState<CrewMember | null>(null);

  // Mock crew data
  const crewMembers: CrewMember[] = [
    {
      id: '1',
      name: 'Captain John Smith',
      pilotNumber: 'P00001',
      email: 'john.smith@airline.com',
      phone: '+1 (555) 100-1001',
      status: getManagerStatusFromScore(45), // 45 = marginal
      fatigueScore: 45,
      basesLocation: 'JFK',
      certifications: ['Commercial Pilot', 'Type Rating - Boeing 737'],
      flightsThisMonth: 7,
      hoursThisMonth: 95,
      lastCheckout: '2024-10-28',
    },
    {
      id: '2',
      name: 'First Officer Sarah Johnson',
      pilotNumber: 'P00002',
      email: 'sarah.johnson@airline.com',
      phone: '+1 (555) 100-1002',
      status: getManagerStatusFromScore(72), // 72 = fit
      fatigueScore: 72,
      basesLocation: 'LAX',
      certifications: ['Commercial Pilot', 'Instrument Rating'],
      flightsThisMonth: 10,
      hoursThisMonth: 110,
      lastCheckout: '2024-10-27',
    },
    {
      id: '3',
      name: 'Captain Michael Chen',
      pilotNumber: 'P00003',
      email: 'michael.chen@airline.com',
      phone: '+1 (555) 100-1003',
      status: getManagerStatusFromScore(52), // 52 = marginal
      fatigueScore: 52,
      basesLocation: 'ORD',
      certifications: ['Commercial Pilot', 'Type Rating - Airbus A320'],
      flightsThisMonth: 6,
      hoursThisMonth: 88,
      lastCheckout: '2024-10-26',
    },
    {
      id: '4',
      name: 'First Officer Emily Davis',
      pilotNumber: 'P00004',
      email: 'emily.davis@airline.com',
      phone: '+1 (555) 100-1004',
      status: getManagerStatusFromScore(88), // 88 = fit
      fatigueScore: 88,
      basesLocation: 'MIA',
      certifications: ['Commercial Pilot', 'Instrument Rating'],
      flightsThisMonth: 14,
      hoursThisMonth: 125,
      lastCheckout: '2024-10-25',
    },
    {
      id: '5',
      name: 'Captain Robert Wilson',
      pilotNumber: 'P00005',
      email: 'robert.wilson@airline.com',
      phone: '+1 (555) 100-1005',
      status: getManagerStatusFromScore(48), // 48 = marginal
      fatigueScore: 48,
      basesLocation: 'SFO',
      certifications: ['Commercial Pilot', 'Type Rating - Boeing 777'],
      flightsThisMonth: 8,
      hoursThisMonth: 82,
      lastCheckout: '2024-10-28',
    },
  ];

  const filteredCrew = crewMembers.filter((member) => {
    const matchesSearch =
      member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.pilotNumber.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || member.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'fit':
        return 'badge-success';
      case 'marginal':
        return 'badge-warning';
      case 'unfit':
        return 'badge-danger';
      default:
        return 'badge-info';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'fit':
        return <CheckCircle size={20} className="text-green-600" />;
      case 'marginal':
        return <AlertCircle size={20} className="text-amber-600" />;
      case 'unfit':
        return <AlertCircle size={20} className="text-red-600" />;
      default:
        return <User size={20} />;
    }
  };

  return (
    <div className="container-primary py-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-neutral-900">Crew Profiles</h1>
        <p className="text-neutral-600">Manage and monitor crew member information</p>
      </div>

      {/* Summary Stats */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600">Total Crew</p>
              <p className="text-3xl font-bold text-neutral-900">{crewMembers.length}</p>
            </div>
            <User size={32} className="text-neutral-300" />
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600">Fit for Duty</p>
              <p className="text-3xl font-bold text-green-600">
                {crewMembers.filter((c) => c.status === 'fit').length}
              </p>
            </div>
            <CheckCircle size={32} className="text-green-300" />
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600">Marginal</p>
              <p className="text-3xl font-bold text-amber-600">
                {crewMembers.filter((c) => c.status === 'marginal').length}
              </p>
            </div>
            <AlertCircle size={32} className="text-amber-300" />
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600">Unfit</p>
              <p className="text-3xl font-bold text-red-600">
                {crewMembers.filter((c) => c.status === 'unfit').length}
              </p>
            </div>
            <TrendingDown size={32} className="text-red-300" />
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <Input
              placeholder="Search by name or pilot number..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              icon={<Search size={18} />}
            />
          </div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value as typeof filterStatus)}
            className="input-base md:w-48"
          >
            <option value="all">All Status</option>
            <option value="fit">Fit for Duty</option>
            <option value="marginal">Marginal</option>
            <option value="unfit">Unfit</option>
          </select>
        </div>
      </Card>

      {/* Crew List */}
      <div className="space-y-4">
        {filteredCrew.length === 0 ? (
          <Card>
            <div className="text-center py-8">
              <User size={48} className="mx-auto text-neutral-300 mb-4" />
              <p className="text-neutral-600">No crew members found</p>
            </div>
          </Card>
        ) : (
          filteredCrew.map((member) => (
            <div
              key={member.id}
              onClick={() => setSelectedCrew(member)}
              className="cursor-pointer"
            >
            <Card
              className="hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4 flex-1">
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                    {getStatusIcon(member.status)}
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-lg text-neutral-900">{member.name}</h3>
                      <span className={getStatusBadge(member.status)}>
                        {member.status.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-sm text-neutral-600 mb-2">{member.pilotNumber}</p>

                    <div className="grid md:grid-cols-4 gap-4 mt-3 text-sm">
                      <div>
                        <p className="text-xs text-neutral-500">Fatigue Score</p>
                        <p className="font-semibold text-neutral-900">{member.fatigueScore}%</p>
                      </div>
                      <div>
                        <p className="text-xs text-neutral-500">Base</p>
                        <p className="font-semibold text-neutral-900">{member.basesLocation}</p>
                      </div>
                      <div>
                        <p className="text-xs text-neutral-500">This Month</p>
                        <p className="font-semibold text-neutral-900">
                          {member.flightsThisMonth} flights
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-neutral-500">Hours (MTD)</p>
                        <p className="font-semibold text-neutral-900">{member.hoursThisMonth}h</p>
                      </div>
                    </div>

                    <div className="flex gap-2 mt-3 text-xs text-neutral-500">
                      <div className="flex items-center gap-1">
                        <Mail size={14} />
                        <span>{member.email}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Phone size={14} />
                        <span>{member.phone}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <Button variant="primary" size="sm">
                    View Details
                  </Button>
                  <Button variant="secondary" size="sm">
                    Edit
                  </Button>
                </div>
              </div>
            </Card>
            </div>
          ))
        )}
      </div>

      {/* Detail Panel */}
      {selectedCrew && (
        <Card title={`${selectedCrew.name} - Details`}>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <p className="text-xs text-neutral-500 uppercase tracking-wider">Contact</p>
                <p className="text-neutral-900 font-semibold">{selectedCrew.email}</p>
                <p className="text-neutral-900 font-semibold">{selectedCrew.phone}</p>
              </div>
              <div>
                <p className="text-xs text-neutral-500 uppercase tracking-wider">Base Location</p>
                <p className="text-neutral-900 font-semibold">{selectedCrew.basesLocation}</p>
              </div>
              <div>
                <p className="text-xs text-neutral-500 uppercase tracking-wider">Certifications</p>
                <div className="space-y-1 mt-2">
                  {selectedCrew.certifications.map((cert, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-neutral-900">
                      <div className="w-1.5 h-1.5 bg-primary-600 rounded-full" />
                      <span>{cert}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-xs text-neutral-500 uppercase tracking-wider">
                  Current Fatigue Score
                </p>
                <div className="mt-2">
                  <div className="text-3xl font-bold text-primary-600 mb-2">
                    {selectedCrew.fatigueScore}%
                  </div>
                  <div className="w-full bg-neutral-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${
                        selectedCrew.fatigueScore >= FATIGUE_THRESHOLDS.FIT
                          ? 'bg-green-600'
                          : selectedCrew.fatigueScore >= FATIGUE_THRESHOLDS.CAUTION
                          ? 'bg-amber-600'
                          : 'bg-red-600'
                      }`}
                      style={{ width: `${selectedCrew.fatigueScore}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-neutral-50 p-3 rounded-lg">
                  <p className="text-xs text-neutral-500">Flights (MTD)</p>
                  <p className="text-2xl font-bold text-neutral-900">
                    {selectedCrew.flightsThisMonth}
                  </p>
                </div>
                <div className="bg-neutral-50 p-3 rounded-lg">
                  <p className="text-xs text-neutral-500">Hours (MTD)</p>
                  <p className="text-2xl font-bold text-neutral-900">{selectedCrew.hoursThisMonth}</p>
                </div>
              </div>

              <div>
                <p className="text-xs text-neutral-500 uppercase tracking-wider">
                  Last Checkout
                </p>
                <p className="text-neutral-900 font-semibold">
                  {new Date(selectedCrew.lastCheckout).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 flex gap-2 pt-6 border-t border-neutral-200">
            <Button variant="primary">Review Fatigue History</Button>
            <Button variant="secondary">Send Alert</Button>
            <Button variant="secondary">Restrict from Schedule</Button>
          </div>
        </Card>
      )}
    </div>
  );
};

export default CrewProfilesPage;
