import React, { useState } from 'react';
import Card from '../../components/common/Card';
import PostFlightAnalysis from '../../components/crew/PostFlightAnalysis';
import { CheckCircle, Calendar, Plane, Clock, BarChart3 } from 'lucide-react';
import type { FlightDuty } from '../../types';

const PostFlightCheckPage: React.FC = () => {
  // Mock completed flights
  const mockCompletedFlights: FlightDuty[] = [
    {
      id: '1',
      date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days ago
      flightNumber: 'AA100',
      route: 'JFK-LAX',
      departure: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      arrival: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000 + 5 * 60 * 60 * 1000).toISOString(),
      duration: '5h 30m',
      aircraft: 'Boeing 777',
      crew: {
        captain: 'John Smith',
        firstOfficer: 'Michael Chen',
        flightAttendants: 8,
      },
      riskScore: 45,
      riskLevel: 'medium',
      factors: {
        timezoneChange: -3,
        circadianAlignment: 'fair',
        recentWorkload: 'normal',
      },
      recommendations: ['Maintain hydration', 'Monitor fatigue levels'],
      checkoutRequired: true,
      checkoutCompleted: true,
    },
    {
      id: '2',
      date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
      flightNumber: 'UA256',
      route: 'LAX-ORD',
      departure: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      arrival: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000 + 4 * 60 * 60 * 1000).toISOString(),
      duration: '4h 15m',
      aircraft: 'Airbus A320',
      crew: {
        captain: 'Sarah Johnson',
        firstOfficer: 'David Park',
        flightAttendants: 6,
      },
      riskScore: 52,
      riskLevel: 'medium',
      factors: {
        timezoneChange: -2,
        circadianAlignment: 'fair',
        recentWorkload: 'heavy',
      },
      recommendations: ['Extended rest recommended', 'Avoid heavy meals before sleep'],
      checkoutRequired: true,
      checkoutCompleted: true,
    },
    {
      id: '3',
      date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days ago
      flightNumber: 'DL450',
      route: 'ORD-MIA',
      departure: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      arrival: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000 + 3 * 60 * 60 * 1000).toISOString(),
      duration: '3h 00m',
      aircraft: 'Boeing 737',
      crew: {
        captain: 'Emily Rodriguez',
        firstOfficer: 'James Wilson',
        flightAttendants: 5,
      },
      riskScore: 38,
      riskLevel: 'low',
      factors: {
        timezoneChange: 1,
        circadianAlignment: 'good',
        recentWorkload: 'light',
      },
      recommendations: ['Continue normal routine', 'Good recovery opportunity'],
      checkoutRequired: true,
      checkoutCompleted: true,
    },
    {
      id: '4',
      date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(), // 5 days ago
      flightNumber: 'BA789',
      route: 'MIA-SFO',
      departure: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      arrival: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000 + 5.5 * 60 * 60 * 1000).toISOString(),
      duration: '5h 45m',
      aircraft: 'Airbus A350',
      crew: {
        captain: 'Christopher Lee',
        firstOfficer: 'Amanda Foster',
        flightAttendants: 10,
      },
      riskScore: 68,
      riskLevel: 'high',
      factors: {
        timezoneChange: -3,
        circadianAlignment: 'poor',
        recentWorkload: 'heavy',
      },
      recommendations: ['Priority rest needed', 'Avoid strenuous activity', 'Seek medical clearance if symptoms persist'],
      checkoutRequired: true,
      checkoutCompleted: true,
    },
  ];

  const [postFlightData, setPostFlightData] = useState<Record<string, any>>({});
  const [expandedFlightId, setExpandedFlightId] = useState<string | null>(null);

  const handleSavePostFlight = (flightNumber: string, data: any) => {
    setPostFlightData(prev => ({ ...prev, [flightNumber]: data }));
  };

  const getRiskBadgeColor = (level: string) => {
    const colors = {
      low: 'bg-green-50 border-green-200 text-green-700',
      medium: 'bg-yellow-50 border-yellow-200 text-yellow-700',
      high: 'bg-red-50 border-red-200 text-red-700',
    };
    return colors[level as keyof typeof colors] || colors.low;
  };

  const getCompletionStatus = (flightNumber: string) => {
    return postFlightData[flightNumber] ? 'Completed' : 'Pending';
  };

  const completedCount = Object.keys(postFlightData).length;

  return (
    <div className="container-primary py-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900">Post-Flight Check</h1>
          <p className="text-neutral-600">Complete post-flight analysis for your recent flights</p>
        </div>
      </div>

      {/* Summary stats */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600">Total Flights</p>
              <p className="text-3xl font-bold text-primary-600">{mockCompletedFlights.length}</p>
            </div>
            <Plane size={32} className="text-primary-300" />
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600">Completed</p>
              <p className="text-3xl font-bold text-green-600">{completedCount}</p>
            </div>
            <CheckCircle size={32} className="text-green-300" />
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600">Pending</p>
              <p className="text-3xl font-bold text-amber-600">{mockCompletedFlights.length - completedCount}</p>
            </div>
            <Clock size={32} className="text-amber-300" />
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600">Completion Rate</p>
              <p className="text-3xl font-bold text-blue-600">
                {Math.round((completedCount / mockCompletedFlights.length) * 100)}%
              </p>
            </div>
            <BarChart3 size={32} className="text-blue-300" />
          </div>
        </Card>
      </div>

      {/* Completed Flights List */}
      <Card title="Completed Flights" subtitle="Click to expand and complete post-flight analysis">
        <div className="space-y-3">
          {mockCompletedFlights.map(flight => (
            <div key={flight.id} className="space-y-2">
              {/* Flight Summary Card */}
              <div
                className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
                  expandedFlightId === flight.id
                    ? 'border-primary-300 bg-primary-50'
                    : getRiskBadgeColor(flight.riskLevel)
                } hover:shadow-md`}
                onClick={() => setExpandedFlightId(expandedFlightId === flight.id ? null : flight.id)}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-bold text-lg">{flight.flightNumber}</h3>
                      <span className="badge-info">{flight.route}</span>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          flight.riskLevel === 'high'
                            ? 'bg-red-100 text-red-700'
                            : flight.riskLevel === 'medium'
                            ? 'bg-yellow-100 text-yellow-700'
                            : 'bg-green-100 text-green-700'
                        }`}
                      >
                        {flight.riskLevel.toUpperCase()} Risk
                      </span>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          getCompletionStatus(flight.flightNumber) === 'Completed'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-amber-100 text-amber-700'
                        }`}
                      >
                        {getCompletionStatus(flight.flightNumber)}
                      </span>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4 text-sm text-neutral-600">
                      <div className="flex items-center gap-2">
                        <Calendar size={16} />
                        <span>{new Date(flight.departure).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock size={16} />
                        <span>
                          {new Date(flight.departure).toLocaleTimeString([], {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}{' '}
                          -{' '}
                          {new Date(flight.arrival).toLocaleTimeString([], {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </span>
                      </div>
                    </div>

                    <div className="mt-2 text-sm text-neutral-600">
                      <p>Aircraft: {flight.aircraft} | Duration: {flight.duration}</p>
                      <p>Crew: Captain {flight.crew.captain} + {flight.crew.flightAttendants} FAs</p>
                    </div>

                    {/* Risk factors */}
                    <div className="mt-3 pt-3 border-t border-neutral-200">
                      <p className="text-xs font-medium text-neutral-700 mb-2">Risk Factors:</p>
                      <ul className="text-xs text-neutral-600 space-y-1">
                        <li>• Circadian: {flight.factors.circadianAlignment}</li>
                        <li>• Workload: {flight.factors.recentWorkload}</li>
                        {flight.factors.timezoneChange && (
                          <li>
                            • Timezone change: {flight.factors.timezoneChange > 0 ? '+' : ''}
                            {flight.factors.timezoneChange} hours
                          </li>
                        )}
                      </ul>
                    </div>
                  </div>

                  {/* Expand indicator */}
                  <div className="text-primary-600 text-xl font-bold">
                    {expandedFlightId === flight.id ? '−' : '+'}
                  </div>
                </div>
              </div>

              {/* Post-Flight Analysis - Expanded view */}
              {expandedFlightId === flight.id && (
                <PostFlightAnalysis
                  flight={flight}
                  postFlightData={postFlightData[flight.flightNumber]}
                  nextFlight={
                    mockCompletedFlights.find(f => f.id === flight.id) !== mockCompletedFlights[0]
                      ? undefined
                      : mockCompletedFlights[0]
                  }
                  onSaveAnalysis={(data) => handleSavePostFlight(flight.flightNumber, data)}
                />
              )}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default PostFlightCheckPage;
