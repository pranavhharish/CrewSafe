# CrewSafe - Comprehensive System Documentation

## 1. Executive Summary

**CrewSafe** is an AI-powered Fatigue Risk Management System (FRMS) designed to monitor, assess, and mitigate pilot fatigue and cognitive decline during flight operations. The platform integrates real-time wearable data, advanced AI analysis (Blueskeye AI), and intelligent alert systems to ensure crew safety and operational excellence.

### Key Objectives
- Monitor pilot fatigue in real-time during flight operations
- Provide pre-flight fitness assessments
- Track post-flight recovery and generate personalized recommendations
- Alert managers to high-risk situations
- Maintain comprehensive health and compliance records

---

## 2. System Architecture

### 2.1 Technology Stack

**Frontend:**
- React 18 with TypeScript for type-safe UI development
- Tailwind CSS v4 with custom theme variables
- React Router v6 for client-side routing with protected routes
- Zustand for lightweight state management with persistence
- Recharts for real-time data visualization
- Lucide React for consistent iconography
- Vite for fast development and optimized builds
- PWA (Progressive Web App) for offline capabilities

**Data & State Management:**
- Zustand stores for auth, schedule, and UI state
- LocalStorage for persistence
- Mock data generation for real-time simulation
- Real-time data simulation (5-second intervals)

**Architecture Pattern:**
- Component-based architecture with separation of concerns
- Protected routes with role-based access control (RBAC)
- Store-based state management
- Shared utility components (Card, Button, LoadingSpinner)

### 2.2 Application Structure

```
src/
├── pages/
│   ├── Login.tsx                          # Authentication page
│   ├── crew/
│   │   ├── CrewDashboard.tsx             # Pilot overview dashboard
│   │   ├── MySchedule.tsx                # Flight schedule display
│   │   ├── PostFlightCheckPage.tsx       # Post-flight analysis hub
│   │   ├── PreFlightCheckout.tsx         # Pre-flight assessment
│   │   ├── Health.tsx                    # Health metrics & recovery
│   │   ├── AlertsPage.tsx                # Alert history & management
│   │   ├── InFlightAlertsPage.tsx        # Real-time in-flight monitoring
│   │   ├── ReportsPage.tsx               # Historical reports
│   │   └── ProfilePage.tsx               # Pilot profile & settings
│   └── manager/
│       ├── ManagerDashboard.tsx          # Fleet overview
│       ├── CrewProfilesPage.tsx          # Crew management
│       ├── RosterPage.tsx                # Duty roster & scheduling
│       ├── AnalyticsPage.tsx             # Fleet analytics
│       ├── AlertManagementPage.tsx       # Real-time fleet monitoring
│       └── AlertsPage.tsx                # Alert queue & management
├── components/
│   ├── common/
│   │   ├── Card.tsx                      # Reusable card wrapper
│   │   ├── Button.tsx                    # Styled button component
│   │   ├── LoadingSpinner.tsx            # Loading indicator
│   │   └── BlueskeyeAIPanel.tsx          # AI analysis display
│   ├── crew/
│   │   ├── PostFlightAnalysis.tsx        # Post-flight form & recommendations
│   │   ├── AlertResponsePanel.tsx        # Alert response interface
│   │   └── [other crew components]
│   └── layout/
│       └── Layout.tsx                    # Main layout with sidebar
├── store/
│   ├── authStore.ts                      # Authentication state
│   ├── scheduleStore.ts                  # Flight schedule state
│   └── [other stores]
├── types/
│   └── index.ts                          # TypeScript interfaces & types
├── routes.tsx                            # Route protection & authorization
└── App.tsx                               # Main app component with routing
```

---

## 3. Core Features & Modules

### 3.1 Authentication & Authorization

**Features:**
- JWT-based authentication (simulated)
- Role-based access control (RBAC)
- Two roles: `pilot` and `manager`
- Protected routes that redirect unauthorized users
- Session persistence in localStorage

**User Roles:**

| Feature | Pilot | Manager |
|---------|-------|---------|
| View Schedule | ✓ | ✓ |
| Pre-Flight Checkout | ✓ | ✗ |
| In-Flight Monitoring | ✓ | ✓ |
| Post-Flight Analysis | ✓ | ✗ |
| Health Tracking | ✓ | ✗ |
| Fleet Monitoring | ✗ | ✓ |
| Crew Management | ✗ | ✓ |
| Analytics | ✗ | ✓ |
| Alert Management | ✓ | ✓ |

**Key Files:**
- `src/store/authStore.ts` - Auth state & persistence
- `src/routes.tsx` - Protected route component

---

### 3.2 Fatigue Risk Management Algorithm

The system calculates fatigue and risk scores using a multi-factor weighted approach.

**Fatigue Score Calculation:**
```
Fatigue Score = (
  sleep_quality_factor (0-30) +
  circadian_alignment_factor (0-25) +
  recent_workload_factor (0-25) +
  hrv_trend_factor (0-20)
) × confidence_multiplier
```

**Risk Level Classification:**
- **LOW RISK** (0-40): Normal operations, standard monitoring
- **MEDIUM RISK** (41-70): Enhanced monitoring, recommendations provided
- **HIGH RISK** (71-100): Intervention recommended, alerts escalated

**Key Components:**

#### 3.2.1 Sleep Quality Factor
- Data source: Wearable devices or manual input
- Metrics: Total duration, REM/Deep sleep percentage, sleep efficiency
- Scoring: Optimal = 7-9 hours, 15-20% deep sleep, 20-25% REM

#### 3.2.2 Circadian Alignment Factor
- Time zone changes tracked
- Departure time vs. pilot's natural wake time
- Light exposure recommendations (melatonin suppression)
- East vs. West travel impact differs

#### 3.2.3 Recent Workload Factor
- Flight hours in past 7 days
- Duty time accumulation
- Rest periods between flights
- Categories: Light (0-12h), Normal (12-30h), Heavy (>30h)

#### 3.2.4 Heart Rate Variability (HRV) Trend
- Indicates autonomic nervous system status
- Baseline comparison (individual variation)
- Trend direction: Improving (+5), Stable (0), Declining (-10)

**Key Files:**
- `src/types/index.ts` - FatigueScore interface
- `src/store/scheduleStore.ts` - Fatigue calculation logic

---

### 3.3 Pre-Flight Checkout System

**Purpose:** Comprehensive fitness assessment before flight operations

**Checkout Steps:**

1. **Sleep Report**
   - Source: Wearable device sync or manual entry
   - Metrics: Total sleep, sleep stages, quality rating
   - Decision: Proceed or request additional rest

2. **Self-Assessment**
   - Sleepiness scale (1-10)
   - Symptom checklist (headaches, dizziness, blurred vision, etc.)
   - Subjective fitness rating

3. **Blueskeye AI Scan**
   - Eye tracking (alertness, fixation quality)
   - Microexpression analysis (stress, mood)
   - Voice stress analysis
   - Reaction time cognitive test
   - Score: 0-100 (higher = better)

4. **Cognitive Testing**
   - Reaction time baseline comparison
   - Performance accuracy test
   - Response consistency lapses

5. **Final Decision**
   - **FIT:** Proceed with flight
   - **CAUTION:** Proceed with restrictions/monitoring
   - **NOT FIT:** Grounded until recovery

**Key Files:**
- `src/pages/crew/PreFlightCheckout.tsx`
- `src/types/index.ts` - PreFlightCheckout interface

---

### 3.4 Real-Time In-Flight Monitoring

**Purpose:** Continuous monitoring during active flights

**Data Streams:**

#### 3.4.1 Wearable Biometric Data (5-second intervals)
```typescript
interface WearableData {
  heartRate: number;              // bpm
  heartRateVariability: number;   // ms
  oxygenSaturation: number;       // %
  bodyTemperature: number;        // °C
  respirationRate: number;        // breaths/min
  skinTemperature: number;        // °C
  movementIntensity: number;      // 0-1 scale
  stressLevel: 'low' | 'normal' | 'elevated' | 'high';
  fatigueIndicators: {
    eyeClosureDuration: number;   // ms
    headMovementVariance: number;
    blinkRate: number;            // blinks/min
    eyeTrackingAccuracy: number;  // %
  };
  deviceBattery: number;          // %
  signalQuality: number;          // %
}
```

#### 3.4.2 Blueskeye AI Analysis (5-second intervals)
```typescript
interface BlueskeyeAIAnalysis {
  overallScore: number;           // 0-100
  eyeTracking: {
    status: 'normal' | 'abnormal';
    alertness: number;            // 0-100
    eyeClosureEvents: number;
    fixationQuality: number;      // %
  };
  microExpressions: {
    status: 'normal' | 'abnormal';
    emotionalState: 'calm' | 'neutral' | 'stressed' | 'fatigued';
    confidence: number;           // 0-100
  };
  voiceAnalysis: {
    stress: 'low' | 'medium' | 'high';
    clarity: number;              // 0-100
    speechRate: number;           // words/min
    tone: 'steady' | 'fluctuating' | 'concerning';
  };
  cognitiveAssessment: {
    performanceIndex: number;     // 0-100
    reactionTime: number;         // ms
    responseAccuracy: number;     // %
    lapses: number;               // count
  };
  recommendations: string[];
  requiresIntervention: boolean;
}
```

**Alert Generation Thresholds:**
- Heart Rate > 95 bpm → Health Anomaly Alert
- Blueskeye requiresIntervention → Cognitive Decline Alert
- Stress Level = "high" → Stress Alert
- HRV < baseline - 20% → Fatigue Alert

**Key Files:**
- `src/pages/crew/InFlightAlertsPage.tsx`
- `src/pages/manager/AlertManagementPage.tsx`
- `src/components/common/BlueskeyeAIPanel.tsx`

---

### 3.5 Alert System

**Alert Lifecycle:**

1. **Generation** - Automatically generated based on thresholds
2. **Queuing** - Stored in alert queue with metadata
3. **Notification** - Displayed to relevant users
4. **Acknowledgment** - User confirms receipt
5. **Resolution** - Issue resolved or escalated
6. **Archival** - Historical records maintained

**Alert Types:**

#### Pre-Flight Alerts
- Fitness check failures
- Sleep insufficiency
- Cognitive decline
- Medication interactions
- Medical hold status

#### In-Flight Alerts
- Metric degradation (HR, O2, etc.)
- Eye tracking abnormalities
- Stress level escalation
- Fatigue index increase
- System/device failures

#### Post-Flight Alerts
- Recovery status warnings
- Recommendation compliance
- Health trend analysis
- Duty time violations

**Alert Severity Levels:**
- **LOW** - Informational, no immediate action
- **MEDIUM** - Monitor closely, advisory
- **HIGH** - Action recommended, escalation path
- **CRITICAL** - Immediate intervention required

**Alert Sources:**
- Wearable devices
- Blueskeye AI
- Manual reports
- System checks
- Combined analysis

**Key Files:**
- `src/pages/crew/AlertsPage.tsx`
- `src/pages/manager/AlertsPage.tsx`
- `src/pages/manager/AlertManagementPage.tsx`
- `src/components/crew/AlertResponsePanel.tsx`
- `src/types/index.ts` - Alert interfaces

---

### 3.6 Post-Flight Analysis & Recovery Recommendations

**Purpose:** Generate personalized recovery guidance based on flight and biometric data

**Data Collection Points:**

1. **Self-Assessment Form**
   - Mental state: excellent/good/fair/poor
   - Physical state: excellent/good/fair/poor
   - Stress level: 1-5 scale
   - Sleep quality: 1-5 scale

2. **Flight Metrics**
   - Duration (minutes)
   - Timezone change (±hours)
   - Average heart rate (bpm)
   - Peak heart rate (bpm)
   - Stress index (0-100)
   - Fatigue score (0-100)

**Recommendation Engine:**

The system generates 6 categories of personalized recommendations:

#### 1. Rest & Recovery
```
Base Rest = 8 hours
Fatigue Adjustment = 0-3 hours (based on fatigue score > 70)
Timezone Adjustment = |timezone change| × 0.5 hours
Total = Base + Fatigue + Timezone

Example: Fatigued + 8-hour flight westward
= 8 + 3 + (8 × 0.5) = 15 hours rest required
```

**Priority:** CRITICAL if high fatigue, MEDIUM if fatigued, LOW if normal

#### 2. Circadian Alignment
- **Eastbound travel:** Advance sleep time 30min/hour, seek morning light, melatonin at evening
- **Westbound travel:** Delay sleep time 30min/hour, seek evening light, melatonin at morning
- **No timezone change:** Maintain normal sleep schedule

**Priority:** CRITICAL if timezone > 6 hours, HIGH if 3-6 hours, MEDIUM if 1-3 hours

#### 3. Nutrition & Hydration
```
Fluid Intake = Flight Duration / 3 liters
Example: 5-hour flight = 1.7 liters water

Meal Timing:
- Light meal 2-3 hours before sleep
- Protein for sustained energy
- Avoid alcohol for 12+ hours
- High iron foods to maintain oxygenation
```

**Priority:** MEDIUM always, HIGH if flight > 6 hours

#### 4. Activity & Exercise
- Low fatigue: Moderate exercise (30min walk)
- Medium fatigue: Light activity (stretching, yoga)
- High fatigue: Rest-only (avoid strenuous activity)

**Priority:** LOW if fatigued, MEDIUM if normal

#### 5. Pre-Flight Preparation
- Hours until next flight determines urgency
- Preparation starts 24 hours before
- Critical items if < 18 hours rest available

**Priority:** CRITICAL if < 12 hours, HIGH if 12-18 hours, MEDIUM if 18+ hours

#### 6. Health Monitoring
- Daily HRV tracking
- Sleep pattern monitoring
- Resting heart rate trends
- Symptom journal logging

**Priority:** MEDIUM always, HIGH if HRV declining

**Key Files:**
- `src/pages/crew/PostFlightCheckPage.tsx`
- `src/components/crew/PostFlightAnalysis.tsx`
- `src/types/index.ts` - PostFlightData interface

---

## 4. Page-by-Page Functionality

### 4.1 Crew (Pilot) Pages

#### **Dashboard** (`/crew/dashboard`)
- Quick health status overview
- Upcoming flights summary (next 7 days)
- Current fatigue score with trend
- Active alerts count
- Recovery score indicator
- Quick links to critical functions

#### **Schedule** (`/crew/schedule`)
- List of all scheduled flights
- Flight details: number, route, aircraft, crew
- Departure/arrival times
- Risk level indicators
- Checkout status
- Risk factors display
- Recommendations
- Pre-flight checkout button

#### **Post-Flight Check** (`/crew/post-flight`)
- Hub for completed flights
- 4 mock completed flights for testing
- Expandable flight cards
- Summary stats: Total, Completed, Pending, Rate %
- Inline PostFlightAnalysis form for each flight
- Self-assessment form
- Flight metrics input
- 6-category recommendations display

#### **Health** (`/crew/health`)
- Sleep tracking charts
- HRV trends
- Resting heart rate trends
- Activity summary
- Recovery score
- Biometric history
- Trends and patterns
- Alerts based on health metrics

#### **Alerts** (`/crew/alerts`)
- Historical alert list
- Alert filtering by severity
- Search functionality
- Alert details and context
- Action history
- Recommendation tracking
- Export capabilities

#### **In-Flight Alerts** (`/crew/in-flight-alerts`)
**Real-time monitoring during active flights**
- Flight status bar (in-flight/ground)
- 4-metric critical dashboard:
  - Heart Rate (bpm) with color coding
  - O₂ Saturation (%)
  - Stress Level (low/elevated/high)
  - Device Battery (%)
- Real-time biometric chart (20-point history)
- Blueskeye AI panel with:
  - Overall score (0-100)
  - Eye tracking status
  - Microexpression analysis
  - Voice analysis
  - Cognitive assessment
  - Intervention alerts
- Active alerts list
- Context-specific recommended actions

#### **Reports** (`/crew/reports`)
- Monthly/quarterly fatigue trends
- Flight history analysis
- Recovery pattern analysis
- Alert frequency and types
- Compliance reports
- Downloadable reports

#### **Profile** (`/crew/profile`)
- Pilot information (name, ID, rank, base)
- Wearable device management
- Notification preferences
- Privacy settings
- Contact information
- Emergency contacts

#### **Pre-Flight Checkout** (`/crew/checkout/:flightNumber`)
- 5-step checkout process
- Sleep report (auto-sync + manual)
- Self-assessment questions
- Blueskeye AI scan
- Cognitive test
- Final fitness decision
- Advisory notes
- Confirmation required

---

### 4.2 Manager Pages

#### **Dashboard** (`/manager/dashboard`)
- Fleet-wide health summary
- High-risk pilots list
- Active flights count
- Alert summary (by severity)
- Recovery trends
- Compliance metrics
- Key performance indicators

#### **Crew Profiles** (`/manager/crew`)
- Sortable crew list
- Pilot details (rank, base, certifications)
- Current status (fit/caution/not fit)
- Recent alerts
- Flight hours (monthly/yearly)
- Health metrics summary
- Performance ratings
- Drill-down to detailed profiles

#### **Roster** (`/manager/roster`)
- Duty schedule view (calendar)
- Crew assignments
- Flight coverage
- Rest day tracking
- Rotation patterns
- Scheduling conflicts
- Planning tools

#### **Analytics** (`/manager/analytics`)
- Fleet fatigue trends
- Alert frequency analysis
- By pilot, route, time period
- Recovery patterns
- Incident rates
- Compliance metrics
- Custom report generation
- Export to CSV/PDF

#### **In-Flight Alerts** (`/manager/alerts-live`)
**Real-time fleet monitoring**
- Multiple active flights displayed
- Flight selection dropdown
- Real-time biometric chart
- Blueskeye AI analysis
- Alert history for selected flight
- Severity filtering
- Summary metrics
- Drill-down capabilities

#### **Alert Management** (`/manager/alerts`)
**Comprehensive alert queue**
- 12+ mock alerts across all phases:
  - Pre-flight: Fit check failures
  - In-flight: Metric degradation + Blueskeye AI
  - Post-flight: Recovery analysis
- Multi-level filtering:
  - By severity (critical/high/medium/low)
  - By phase (pre/in/post-flight)
  - By category (fit check, metrics, AI, system)
  - By status (new/acknowledged/resolved)
- Search by pilot, flight number, message
- Statistics dashboard
  - Total alerts, breakdown by severity
  - Breakdown by phase and category
- Expandable alert details
- Action tracking
- Acknowledge/resolve/escalate functions

---

## 5. Data Flow & Integration

### 5.1 Authentication Flow
```
Login Page
    ↓
Credentials Submitted
    ↓
AuthStore.login() - JWT validation (simulated)
    ↓
Role-based Redirect (pilot/manager)
    ↓
ProtectedRoute Guard
    ↓
Dashboard or Role-specific Page
```

### 5.2 Real-Time Monitoring Flow
```
Wearable Device
    ↓
BLE/API Data Stream (simulated 5-sec interval)
    ↓
WearableData Processing
    ↓
Blueskeye AI Analysis (parallel)
    ↓
Alert Generation (threshold comparison)
    ↓
ScheduleStore update
    ↓
UI Re-render (React state)
    ↓
Crew & Manager Dashboards Updated
```

### 5.3 Pre-Flight Checkout Flow
```
MySchedule → Pre-Flight Checkout Button
    ↓
5-Step Checkout Component
    ↓
Data Collection (sleep, assessment, AI, cognitive)
    ↓
Score Calculation
    ↓
FIT/CAUTION/NOT FIT Decision
    ↓
Confirmation & Storage
    ↓
Schedule Update (checkoutCompleted = true)
```

### 5.4 Post-Flight Analysis Flow
```
Flight Completion
    ↓
PostFlightCheckPage Display
    ↓
User Expands Flight Card
    ↓
PostFlightAnalysis Form Loaded
    ↓
Self-Assessment + Flight Metrics Input
    ↓
Recommendation Engine Processing
    ↓
6-Category Recommendations Generated
    ↓
Display with Priority Levels
    ↓
Save Analysis (state storage)
```

---

## 6. State Management (Zustand Stores)

### 6.1 Auth Store
```typescript
interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  checkAuth(): void;
  login(email: string, password: string): void;
  logout(): void;
  setUser(user: User): void;
}
```

**Persistence:** localStorage key `auth-store`

**Key Data:**
- User role (pilot/manager)
- User ID for filtering data
- Session state

### 6.2 Schedule Store
```typescript
interface ScheduleState {
  duties: FlightDuty[];
  loading: boolean;
  fetchDuties(userId: string): void;
}
```

**Data Source:** Mock data or API
**Update Frequency:** On demand
**Key Data:**
- Flight list
- Risk scores
- Checkout status
- Duty hours

### 6.3 Additional Stores
- Theme store (light/dark mode)
- Notification store (alert queue)
- User preferences store

---

## 7. Key Algorithms & Calculations

### 7.1 Fatigue Score Calculation
```
sleep_quality = (total_sleep / 8) × 30  [0-30]
circadian = (alignment_score / 100) × 25  [0-25]
workload = (hours_flown / 12) × 25  [0-25]
hrv_trend = (hrv_vs_baseline) × 20  [0-20]

Fatigue Score = sleep_quality + circadian + workload + hrv_trend
Range: 0-100
Status:
  0-40 = LOW RISK
  41-70 = MEDIUM RISK
  71-100 = HIGH RISK
```

### 7.2 Risk Level Determination
```
Risk Score Calculation:
fatigue_component (0-40)
+ workload_component (0-30)
+ recovery_score (0-20)
+ circadian_alignment (0-10)

Risk Level:
0-35 = LOW (green badge)
36-65 = MEDIUM (yellow badge)
66-100 = HIGH (red badge)
```

### 7.3 Rest Requirement Calculation
```
Base Rest = 8 hours

if (fatigueScore > 70) {
  rest += 3 hours
}

if (timezoneChange > 0) {
  rest += |timezoneChange| × 0.5
} else if (timezoneChange < 0) {
  rest += |timezoneChange| × 0.75
}

Total Rest Required = 8 to 15 hours
```

### 7.4 Blueskeye AI Overall Score
```
eyeTracking (30% weight)
+ microExpressions (20% weight)
+ voiceAnalysis (25% weight)
+ cognitiveAssessment (25% weight)

= Overall Score (0-100)

Interpretation:
80-100 = Optimal (green)
60-79 = Moderate (amber)
0-59 = Caution (red)
```

---

## 8. Mock Data & Testing

### 8.1 Mock Flights (PostFlightCheckPage)
```typescript
[
  {
    id: '1',
    flightNumber: 'AA100',
    route: 'JFK-LAX',
    date: 2 days ago,
    duration: '5h 30m',
    aircraft: 'Boeing 777',
    riskLevel: 'medium',
    timezone: -3,
    crew: { captain, firstOfficer, flightAttendants }
  },
  // ... 3 more flights
]
```

### 8.2 Mock Alerts (AlertsPage)
```typescript
[
  {
    id: 'ALT001',
    type: 'pre_flight_failure',
    severity: 'high',
    pilot: 'Captain John Smith',
    flight: 'AA100',
    title: 'Pre-Flight Fit Check Failed',
    description: 'Insufficient sleep detected...',
    phase: 'pre_flight'
  },
  // ... 11 more mock alerts
]
```

### 8.3 Real-Time Data Simulation
```typescript
// InFlightAlertsPage generates synthetic data every 5 seconds
useEffect(() => {
  const interval = setInterval(() => {
    const newData = {
      heartRate: 72 + Math.random() * 30,
      oxygenSaturation: 97 + Math.random() * 2,
      stressLevel: calculateStress(),
      fatigueIndicators: generateFatigueData()
    };
    setWearableData(newData);
  }, 5000);
}, [isInFlight]);
```

---

## 9. Testing Guide

### 9.1 Testing Pre-Flight Checkout
1. Navigate to `/crew/schedule`
2. Click "Pre-Flight" button on any upcoming flight
3. Complete 5-step checkout:
   - Enter sleep data (8-9 hours optimal)
   - Rate sleepiness (1-3 ideal)
   - Blueskeye scan (will auto-generate)
   - Cognitive test (will auto-generate)
4. Verify FIT/CAUTION/NOT FIT decision
5. Confirm to mark checkout as complete

### 9.2 Testing In-Flight Monitoring
1. Navigate to `/crew/in-flight-alerts`
2. Observe real-time metrics updating every 5 seconds
3. Watch heart rate spike occasionally (generates alerts)
4. Observe Blueskeye AI score updates
5. Test alert acknowledgment
6. Test alert resolution

### 9.3 Testing Post-Flight Analysis
1. Navigate to `/crew/post-flight`
2. Click "+" to expand a completed flight
3. Fill in self-assessment (mental, physical, stress, sleep)
4. Enter flight metrics (duration, timezone, biometrics, fatigue)
5. Click "Save Post-Flight Analysis"
6. Verify recommendations generate with priority levels
7. Check completion stats update

### 9.4 Testing Manager Alert Management
1. Navigate to `/manager/alerts`
2. View 12 mock alerts across phases
3. Filter by severity (critical/high/medium/low)
4. Filter by phase (pre/in/post)
5. Filter by category (fit check/metrics/AI/system)
6. Search by pilot name or flight number
7. Expand alerts to see details
8. Verify stats dashboard updates

### 9.5 Testing Manager Real-Time Monitoring
1. Navigate to `/manager/alerts-live`
2. Select a flight from dropdown
3. Observe real-time biometric chart
4. Watch Blueskeye AI analysis update
5. See alerts appear as thresholds are exceeded
6. Test severity filtering

---

## 10. Configuration & Customization

### 10.1 Tailwind Theme Configuration
**File:** `tailwind.config.js`

```javascript
@theme {
  colors: {
    primary: colors.blue,          // Main action color
    success: colors.green,         // Success state
    warning: colors.amber,         // Warning state
    danger: colors.red,            // Error state
    neutral: colors.gray,          // Neutral colors
  }
}
```

### 10.2 Alert Thresholds
**Location:** `src/pages/crew/InFlightAlertsPage.tsx`

Modify these lines to adjust alert generation:
```typescript
if (newWearable.heartRate > 95) {  // Change 95 to adjust threshold
  // Generate alert
}
```

### 10.3 Recommendation Weights
**Location:** `src/components/crew/PostFlightAnalysis.tsx`

Adjust weighting in `generateRecommendations()`:
```typescript
const baseRest = 8;  // Change base rest requirement
const fatigueAdjustment = isFatigued ? 3 : 0;  // Change multiplier
const tzAdjustment = Math.abs(data.timezonesChange) * 0.5;  // Change factor
```

---

## 11. Performance Considerations

### 11.1 Build Size
- Main bundle: ~778 KB minified
- CSS: ~38 KB
- Gzip: ~221 KB (JavaScript)
- PWA: Caches critical assets for offline

### 11.2 Optimization Strategies
1. Code splitting for large components
2. Lazy loading of pages with React Router
3. Memoization of expensive calculations
4. Virtual scrolling for long alert lists
5. Recharts optimization for real-time charts

### 11.3 Real-Time Performance
- WebSocket updates simulated at 5-second intervals
- State updates batched for multiple data points
- UI re-renders optimized with React 18 automatic batching

---

## 12. Security Considerations

### 12.1 Authentication
- JWT tokens stored in localStorage
- Protected routes require authentication
- Role-based access control enforced
- Session timeout recommendations

### 12.2 Data Privacy
- Wearable data transmitted encrypted (in production)
- Personal health information (PHI) compliant
- GDPR considerations for data retention
- Audit logs for compliance

### 12.3 API Security
- Rate limiting recommended
- CORS configuration
- Input validation on all forms
- XSS prevention through React escaping
- CSRF protection on state changes

---

## 13. Integration Points (Future)

### 13.1 Wearable Device Integration
```
Device API → Backend Service → Frontend WebSocket
├── Oura Ring (HRV, sleep, activity)
├── Apple Watch (heart rate, temperature)
├── Fitbit (biometrics, sleep)
└── Custom Aviation Suits
```

### 13.2 Backend API Integration
```
Frontend Form Submission
→ POST /api/checkout
→ POST /api/alert/acknowledge
→ GET /api/flights/{pilotId}
→ GET /api/alerts/history
```

### 13.3 Third-Party Integrations
- Blueskeye AI API (video analysis)
- SMS/Email notifications
- Calendar systems
- HR/Scheduling systems
- Medical records systems

---

## 14. Troubleshooting & Common Issues

### 14.1 Styling Issues
**Problem:** Components not styled properly
**Solution:**
1. Check Tailwind classes are valid v4 syntax
2. Ensure Card wrapper is applied
3. Verify globals.css imports Tailwind

### 14.2 Real-Time Data Not Updating
**Problem:** In-flight metrics frozen
**Solution:**
1. Check if isInFlight state is true
2. Verify setInterval is running
3. Check browser console for errors

### 14.3 Alerts Not Generating
**Problem:** No alerts on InFlightAlertsPage
**Solution:**
1. Verify wearable data thresholds
2. Check heartRate calculation (should exceed 95)
3. Ensure alert state is being updated

### 14.4 Build Errors
**Problem:** TypeScript compilation errors
**Solution:**
1. Run `npm run build` to see errors
2. Check unused variables with `-- noUnusedLocals`
3. Verify all imports are correct

---

## 15. Maintenance & Updates

### 15.1 Regular Tasks
- Update mock data frequencies
- Refresh component dependencies
- Monitor bundle size
- Test real-time performance
- Verify alert accuracy

### 15.2 Version Management
- Keep React and dependencies updated
- Monitor Tailwind CSS releases
- Update TypeScript definitions
- Review security advisories

### 15.3 Documentation Updates
- Update this guide with new features
- Maintain API documentation
- Document custom algorithms
- Create runbooks for operations

---

## 16. Deployment Guide

### 16.1 Development Environment
```bash
npm install           # Install dependencies
npm run dev          # Start dev server (http://localhost:5173)
```

### 16.2 Production Build
```bash
npm run build        # Create optimized production build
npm run preview      # Preview production build locally
```

### 16.3 Deployment Targets
- Vercel
- Netlify
- GitHub Pages
- Self-hosted (Node.js)
- Docker containerization

---

## 17. Future Enhancements

### Phase 2 Features
- [ ] Real wearable device integration
- [ ] Backend API integration
- [ ] Database persistence
- [ ] Multi-language support
- [ ] Mobile app (React Native)
- [ ] Advanced analytics dashboards
- [ ] Predictive fatigue modeling
- [ ] Integration with airline systems

### Phase 3 Features
- [ ] Machine learning fatigue prediction
- [ ] Video analysis for Blueskeye AI
- [ ] Advanced scheduling optimization
- [ ] Crew pairing analysis
- [ ] Route difficulty scoring
- [ ] Environmental factor integration

---

## 18. Quick Reference

### Key Keyboard Shortcuts
- `Ctrl/Cmd + /` - Search (future feature)
- `Ctrl/Cmd + K` - Command palette (future feature)

### Important File Locations
- Types: `src/types/index.ts`
- Stores: `src/store/`
- Components: `src/components/`
- Pages: `src/pages/`
- Styles: `globals.css`, `tailwind.config.js`

### API Endpoints (Future)
```
POST /api/auth/login
POST /api/auth/logout
GET /api/flights/{pilotId}
POST /api/checkout/{flightId}
POST /api/alerts/acknowledge
GET /api/analytics/dashboard
```

---

## 19. Contact & Support

**Development Team:** CrewSafe Development
**Project:** Fatigue Risk Management System
**Repository:** https://github.com/[org]/crewsafe
**Documentation:** This file + inline code comments
**Issues:** GitHub Issues tracker

---

**Last Updated:** October 28, 2025
**Version:** 1.0.0 (MVP)
**Status:** Active Development
