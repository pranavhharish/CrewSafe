import React, { useState } from 'react';
import { useAuthStore } from '../../store/authStore';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import { User, Mail, Phone, MapPin, Badge, AlertCircle, Save } from 'lucide-react';

interface ProfileData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  location: string;
  pilotNumber: string;
  certifications: string[];
  baseSleepRequirement: number;
  fatigueThreshold: number;
}

const ProfilePage: React.FC = () => {
  const { user } = useAuthStore();
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState<ProfileData>({
    firstName: user?.name?.split(' ')[0] || 'John',
    lastName: user?.name?.split(' ')[1] || 'Doe',
    email: user?.email || 'john.doe@airline.com',
    phone: '+1 (555) 123-4567',
    location: 'New York, NY',
    pilotNumber: 'P12345',
    certifications: ['Commercial Pilot', 'Instrument Rating', 'Type Rating - Boeing 737'],
    baseSleepRequirement: 8,
    fatigueThreshold: 75,
  });

  const [formData, setFormData] = useState(profileData);

  const handleSave = () => {
    setProfileData(formData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData(profileData);
    setIsEditing(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === 'baseSleepRequirement' || name === 'fatigueThreshold'
        ? parseInt(value)
        : value,
    });
  };

  return (
    <div className="container-primary py-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-neutral-900">Profile & Settings</h1>
        <p className="text-neutral-600">Manage your personal information and preferences</p>
      </div>

      {/* Profile Card */}
      <Card>
        <div className="flex items-start justify-between gap-4 mb-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center">
              <User size={32} className="text-primary-600" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-neutral-900">
                {profileData.firstName} {profileData.lastName}
              </h2>
              <p className="text-neutral-600">{profileData.pilotNumber}</p>
            </div>
          </div>
          {!isEditing && (
            <Button variant="primary" onClick={() => setIsEditing(true)}>
              Edit Profile
            </Button>
          )}
        </div>

        {/* Contact Information */}
        <div className="space-y-4">
          <h3 className="font-semibold text-neutral-900">Contact Information</h3>

          {isEditing ? (
            <div className="grid md:grid-cols-2 gap-4">
              <Input
                label="First Name"
                name="firstName"
                value={formData.firstName}
                onChange={handleInputChange}
              />
              <Input
                label="Last Name"
                name="lastName"
                value={formData.lastName}
                onChange={handleInputChange}
              />
              <Input
                label="Email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleInputChange}
                icon={<Mail size={18} />}
              />
              <Input
                label="Phone"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                icon={<Phone size={18} />}
              />
              <Input
                label="Location"
                name="location"
                value={formData.location}
                onChange={handleInputChange}
                icon={<MapPin size={18} />}
              />
              <Input
                label="Pilot Number"
                name="pilotNumber"
                value={formData.pilotNumber}
                disabled
                icon={<Badge size={18} />}
              />
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex items-center gap-3">
                <Mail size={20} className="text-neutral-400" />
                <div>
                  <p className="text-xs text-neutral-500">Email</p>
                  <p className="text-neutral-900">{profileData.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={20} className="text-neutral-400" />
                <div>
                  <p className="text-xs text-neutral-500">Phone</p>
                  <p className="text-neutral-900">{profileData.phone}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <MapPin size={20} className="text-neutral-400" />
                <div>
                  <p className="text-xs text-neutral-500">Location</p>
                  <p className="text-neutral-900">{profileData.location}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Badge size={20} className="text-neutral-400" />
                <div>
                  <p className="text-xs text-neutral-500">Pilot Number</p>
                  <p className="text-neutral-900">{profileData.pilotNumber}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* Certifications */}
      <Card title="Certifications & Ratings">
        <div className="space-y-2">
          {profileData.certifications.map((cert, idx) => (
            <div key={idx} className="flex items-center gap-2 p-3 bg-neutral-50 rounded-lg">
              <div className="w-2 h-2 bg-green-600 rounded-full" />
              <span className="text-neutral-900">{cert}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* Health & Preferences */}
      <Card title="Health & Safety Preferences">
        <div className="space-y-4">
          {isEditing ? (
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  Base Sleep Requirement (hours)
                </label>
                <input
                  type="number"
                  name="baseSleepRequirement"
                  min="6"
                  max="12"
                  value={formData.baseSleepRequirement}
                  onChange={handleInputChange}
                  className="input-base"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  Fatigue Alert Threshold (%)
                </label>
                <input
                  type="number"
                  name="fatigueThreshold"
                  min="50"
                  max="100"
                  value={formData.fatigueThreshold}
                  onChange={handleInputChange}
                  className="input-base"
                />
              </div>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-neutral-50 p-4 rounded-lg">
                <p className="text-sm text-neutral-600 mb-1">Base Sleep Requirement</p>
                <p className="text-2xl font-bold text-neutral-900">
                  {profileData.baseSleepRequirement} hours
                </p>
              </div>
              <div className="bg-neutral-50 p-4 rounded-lg">
                <p className="text-sm text-neutral-600 mb-1">Fatigue Alert Threshold</p>
                <p className="text-2xl font-bold text-neutral-900">
                  {profileData.fatigueThreshold}%
                </p>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* Notification Settings */}
      <Card title="Notification Settings">
        <div className="space-y-4">
          <label className="flex items-start gap-3 cursor-pointer">
            <input type="checkbox" defaultChecked className="mt-1" />
            <div>
              <p className="font-medium text-neutral-900">High Fatigue Alerts</p>
              <p className="text-sm text-neutral-600">Receive alerts when fatigue exceeds threshold</p>
            </div>
          </label>

          <label className="flex items-start gap-3 cursor-pointer">
            <input type="checkbox" defaultChecked className="mt-1" />
            <div>
              <p className="font-medium text-neutral-900">Schedule Changes</p>
              <p className="text-sm text-neutral-600">Get notified when your schedule is modified</p>
            </div>
          </label>

          <label className="flex items-start gap-3 cursor-pointer">
            <input type="checkbox" defaultChecked className="mt-1" />
            <div>
              <p className="font-medium text-neutral-900">Health Reminders</p>
              <p className="text-sm text-neutral-600">Daily reminders for health check-ins</p>
            </div>
          </label>

          <label className="flex items-start gap-3 cursor-pointer">
            <input type="checkbox" className="mt-1" />
            <div>
              <p className="font-medium text-neutral-900">Weekly Summary</p>
              <p className="text-sm text-neutral-600">Receive weekly health and fatigue summary</p>
            </div>
          </label>
        </div>
      </Card>

      {/* Privacy & Security */}
      <Card title="Privacy & Security">
        <div className="space-y-3">
          <Button variant="secondary" className="w-full">
            Change Password
          </Button>
          <Button variant="secondary" className="w-full">
            Two-Factor Authentication
          </Button>
          <Button variant="secondary" className="w-full">
            Connected Devices
          </Button>
          <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg flex gap-3">
            <AlertCircle size={20} className="text-blue-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-blue-900">
              Your data is encrypted end-to-end and never shared with third parties without consent.
            </p>
          </div>
        </div>
      </Card>

      {/* Edit Actions */}
      {isEditing && (
        <div className="flex gap-3">
          <Button
            variant="primary"
            onClick={handleSave}
            icon={<Save size={18} />}
            className="flex-1"
          >
            Save Changes
          </Button>
          <Button
            variant="secondary"
            onClick={handleCancel}
            className="flex-1"
          >
            Cancel
          </Button>
        </div>
      )}
    </div>
  );
};

export default ProfilePage;
