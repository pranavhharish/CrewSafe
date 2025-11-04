import React, { useState } from 'react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import { Calendar, Plus, X, AlertCircle, CheckCircle, Users } from 'lucide-react';

interface RosterEntry {
  id: string;
  crewName: string;
  flightNumber: string;
  date: string;
  departure: string;
  arrival: string;
  route: string;
  status: 'scheduled' | 'confirmed' | 'completed' | 'cancelled';
}

const RosterPage: React.FC = () => {
  const [currentMonth, setCurrentMonth] = useState(new Date('2024-10-01'));
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [showAddRoster, setShowAddRoster] = useState(false);

  // Mock roster data
  const rosterEntries: RosterEntry[] = [
    {
      id: '1',
      crewName: 'John Smith',
      flightNumber: 'AA100',
      date: '2024-10-05',
      departure: '08:00',
      arrival: '11:30',
      route: 'JFK-LAX',
      status: 'confirmed',
    },
    {
      id: '2',
      crewName: 'Sarah Johnson',
      flightNumber: 'AA200',
      date: '2024-10-05',
      departure: '14:00',
      arrival: '17:15',
      route: 'JFK-ORD',
      status: 'scheduled',
    },
    {
      id: '3',
      crewName: 'Michael Chen',
      flightNumber: 'AA150',
      date: '2024-10-10',
      departure: '06:30',
      arrival: '09:45',
      route: 'LAX-SFO',
      status: 'completed',
    },
    {
      id: '4',
      crewName: 'Emily Davis',
      flightNumber: 'AA300',
      date: '2024-10-15',
      departure: '10:00',
      arrival: '13:30',
      route: 'MIA-JFK',
      status: 'scheduled',
    },
  ];

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const generateCalendarDays = () => {
    const daysInMonth = getDaysInMonth(currentMonth);
    const firstDay = getFirstDayOfMonth(currentMonth);
    const days = [];

    for (let i = 0; i < firstDay; i++) {
      days.push(null);
    }

    for (let i = 1; i <= daysInMonth; i++) {
      days.push(new Date(currentMonth.getFullYear(), currentMonth.getMonth(), i));
    }

    return days;
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'scheduled':
        return 'badge-info';
      case 'confirmed':
        return 'badge-success';
      case 'completed':
        return 'badge-success';
      case 'cancelled':
        return 'badge-danger';
      default:
        return 'badge-info';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed':
      case 'completed':
        return <CheckCircle size={16} className="text-green-600" />;
      case 'cancelled':
        return <AlertCircle size={16} className="text-red-600" />;
      default:
        return <Calendar size={16} className="text-blue-600" />;
    }
  };

  const selectedDateRosters = selectedDate
    ? rosterEntries.filter(
        (entry) =>
          entry.date ===
          `${selectedDate.getFullYear()}-${String(selectedDate.getMonth() + 1).padStart(2, '0')}-${String(selectedDate.getDate()).padStart(2, '0')}`
      )
    : [];

  const calendarDays = generateCalendarDays();
  const monthName = currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  return (
    <div className="container-primary py-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900">Roster Management</h1>
          <p className="text-neutral-600">Manage crew schedules and flight assignments</p>
        </div>
        <Button
          variant="primary"
          icon={<Plus size={18} />}
          onClick={() => setShowAddRoster(true)}
        >
          Add Flight
        </Button>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-3 gap-4">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600">Total Flights</p>
              <p className="text-3xl font-bold text-primary-600">{rosterEntries.length}</p>
            </div>
            <Calendar size={32} className="text-primary-300" />
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600">Confirmed</p>
              <p className="text-3xl font-bold text-green-600">
                {rosterEntries.filter((r) => r.status === 'confirmed').length}
              </p>
            </div>
            <CheckCircle size={32} className="text-green-300" />
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600">Crew Assigned</p>
              <p className="text-3xl font-bold text-blue-600">
                {new Set(rosterEntries.map((r) => r.crewName)).size}
              </p>
            </div>
            <Users size={32} className="text-blue-300" />
          </div>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Calendar */}
        <div className="lg:col-span-2">
          <Card title={`Calendar - ${monthName}`}>
            <div className="space-y-4">
              {/* Month Navigation */}
              <div className="flex justify-between items-center mb-4">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() =>
                    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1))
                  }
                >
                  Previous
                </Button>
                <h2 className="font-semibold text-neutral-900">{monthName}</h2>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() =>
                    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1))
                  }
                >
                  Next
                </Button>
              </div>

              {/* Day headers */}
              <div className="grid grid-cols-7 gap-2 mb-2">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                  <div key={day} className="text-center font-semibold text-neutral-600 text-sm py-2">
                    {day}
                  </div>
                ))}
              </div>

              {/* Calendar grid */}
              <div className="grid grid-cols-7 gap-2">
                {calendarDays.map((date, idx) => {
                  const hasFlights = date
                    ? rosterEntries.some(
                        (entry) =>
                          entry.date ===
                          `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
                      )
                    : false;

                  const isSelected =
                    selectedDate &&
                    date &&
                    date.toDateString() === selectedDate.toDateString();

                  return (
                    <div
                      key={idx}
                      className={`aspect-square p-2 rounded-lg border-2 transition-colors cursor-pointer text-center flex flex-col items-center justify-center ${
                        date === null
                          ? 'bg-neutral-50 border-neutral-100'
                          : isSelected
                          ? 'bg-primary-50 border-primary-600'
                          : hasFlights
                          ? 'bg-green-50 border-green-200 hover:border-green-400'
                          : 'bg-white border-neutral-200 hover:border-neutral-300'
                      }`}
                      onClick={() => date && setSelectedDate(date)}
                    >
                      {date && (
                        <>
                          <span className="text-sm font-semibold text-neutral-900">
                            {date.getDate()}
                          </span>
                          {hasFlights && (
                            <span className="text-xs text-green-600 font-medium">
                              {rosterEntries.filter(
                                (r) =>
                                  r.date ===
                                  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
                              ).length}
                            </span>
                          )}
                        </>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </Card>
        </div>

        {/* Selected Date Details */}
        <div>
          {selectedDate ? (
            <Card title={`Flights - ${selectedDate.toLocaleDateString()}`}>
              <div className="space-y-3">
                {selectedDateRosters.length === 0 ? (
                  <p className="text-neutral-600 text-sm text-center py-4">No flights scheduled</p>
                ) : (
                  selectedDateRosters.map((entry) => (
                    <div
                      key={entry.id}
                      className="border border-neutral-200 rounded-lg p-3 hover:bg-neutral-50"
                    >
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div>
                          <p className="font-semibold text-sm text-neutral-900">
                            {entry.flightNumber}
                          </p>
                          <p className="text-xs text-neutral-600">{entry.route}</p>
                        </div>
                        <span className={`text-xs ${getStatusBadge(entry.status)}`}>
                          {entry.status.toUpperCase()}
                        </span>
                      </div>
                      <div className="text-xs text-neutral-600">
                        <p>{entry.crewName}</p>
                        <p className="mt-1">
                          {entry.departure} - {entry.arrival}
                        </p>
                      </div>
                      <div className="flex gap-1 mt-2">
                        <Button variant="secondary" size="sm" className="flex-1">
                          Edit
                        </Button>
                        <Button variant="secondary" size="sm" icon={<X size={14} />}>
                          {' '}
                        </Button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </Card>
          ) : (
            <Card>
              <div className="text-center py-8 text-neutral-600">
                <Calendar size={32} className="mx-auto mb-2 text-neutral-300" />
                <p>Select a date to view flights</p>
              </div>
            </Card>
          )}
        </div>
      </div>

      {/* Add Flight Modal */}
      {showAddRoster && (
        <Card title="Add New Flight Assignment">
          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2">Crew Member</label>
              <select className="input-base">
                <option>Select crew member...</option>
                <option>John Smith</option>
                <option>Sarah Johnson</option>
                <option>Michael Chen</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2">Flight Number</label>
              <input type="text" className="input-base" placeholder="AA100" />
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2">Date</label>
              <input type="date" className="input-base" />
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2">Route</label>
              <input type="text" className="input-base" placeholder="JFK-LAX" />
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2">Departure</label>
              <input type="time" className="input-base" />
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2">Arrival</label>
              <input type="time" className="input-base" />
            </div>
          </div>

          <div className="flex gap-2 pt-4 border-t border-neutral-200">
            <Button variant="primary" className="flex-1" onClick={() => setShowAddRoster(false)}>
              Add Flight
            </Button>
            <Button
              variant="secondary"
              className="flex-1"
              onClick={() => setShowAddRoster(false)}
            >
              Cancel
            </Button>
          </div>
        </Card>
      )}

      {/* Upcoming Flights List */}
      <Card title="All Scheduled Flights" subtitle="Sorted by date">
        <div className="space-y-2 max-h-80 overflow-y-auto">
          {rosterEntries.map((entry) => (
            <div
              key={entry.id}
              className="flex items-center justify-between p-3 bg-neutral-50 rounded-lg border border-neutral-200"
            >
              <div className="flex items-center gap-3 flex-1">
                <div className="flex-shrink-0">{getStatusIcon(entry.status)}</div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-neutral-900 text-sm">{entry.flightNumber}</p>
                  <p className="text-xs text-neutral-600">
                    {entry.crewName} • {entry.route} • {entry.date}
                  </p>
                </div>
              </div>
              <span className={`text-xs font-medium ${getStatusBadge(entry.status)}`}>
                {entry.status.toUpperCase()}
              </span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default RosterPage;
