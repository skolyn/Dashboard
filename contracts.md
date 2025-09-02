# Skolyn Clinical Intelligence Dashboard - API Contracts & Integration Guide

## Overview
This document outlines the API contracts, mock data structure, and integration plan for converting the frontend-only Skolyn prototype into a full-stack application.

## Current Implementation Status
✅ **COMPLETED**: Frontend-only implementation with sophisticated mock system
⏳ **NEXT**: Backend development with real APIs
⏳ **FINAL**: Frontend-backend integration

## API Contracts

### Authentication APIs

#### POST /api/auth/login
**Request:**
```typescript
{
  email: string;
  password: string;
}
```

**Response:**
```typescript
{
  user: {
    id: string;
    name: string;
    email: string;
    role: 'Radiologist' | 'Admin' | 'Technician';
    institutionId: string;
    avatar?: string;
  };
  token: string; // JWT token
}
```

#### POST /api/auth/validate
**Headers:** `Authorization: Bearer <token>`
**Response:** `{ valid: boolean; user: User }`

### Patient Study APIs

#### GET /api/studies
**Query Parameters:**
- `modality?: string` (Breast MRI, Brain MRI, Knee MRI, Chest CT)
- `status?: string` (Urgent AI Finding, AI Finding, AI Normal, Pending Analysis)
- `assignedTo?: string`
- `limit?: number`
- `offset?: number`

**Response:**
```typescript
{
  studies: PatientStudy[];
  total: number;
}
```

#### GET /api/studies/:studyId
**Response:**
```typescript
{
  studyId: string;
  patientId: string;
  studyDate: string;
  studyDescription: string;
  series: DicomSeries[];
}
```

#### GET /api/studies/:studyId/analysis
**Response:**
```typescript
{
  requestId: string;
  modelName: string;
  modelVersion: string;
  executionMetadata: {
    inferenceTimeMs: number;
    timestampUtc: string;
  };
  results: AIFinding[];
}
```

#### GET /api/patients/:patientId/history
**Response:**
```typescript
{
  studies: HistoricalStudy[];
}
```

### Search APIs

#### GET /api/search/studies?q={query}
**Response:**
```typescript
{
  studies: PatientStudy[];
  total: number;
}
```

## Mock Data to Real Data Migration

### Current Mock Data in Frontend
The following mock data files will be replaced with real API calls:

1. **`/src/mock/mockData.ts`** - Contains all mock patient studies, AI analysis results, and historical data
2. **`/src/services/mockApi.ts`** - Mock API service layer

### Mock to API Migration Plan

#### Phase 1: Authentication System
- Replace `mockAuthService` with real JWT-based authentication
- Implement secure token storage and refresh logic
- Add proper error handling for authentication failures

#### Phase 2: Patient Studies
- Replace `mockApiService.getPatientStudies()` with real API call to `GET /api/studies`
- Implement proper pagination and filtering
- Add loading states and error handling

#### Phase 3: DICOM Integration
- Replace mock DICOM placeholders with real medical image integration
- Implement proper DICOM viewer with real image data
- Add image caching and optimization

#### Phase 4: AI Analysis
- Replace mock AI results with real AI service integration
- Implement proper AI processing pipeline
- Add real-time status updates for AI analysis

## Frontend Components Requiring Integration

### Authentication Flow
- **File:** `/src/components/auth/LoginScreen.tsx`
- **Changes:** Update to call real authentication API
- **Error Handling:** Add proper form validation and error messages

### Smart Worklist
- **File:** `/src/components/layout/SmartWorklist.tsx`
- **Changes:** Replace mock API calls with real endpoints
- **Features:** Add real-time updates, WebSocket integration for status changes

### Study Viewer
- **File:** `/src/components/dashboard/StudyViewer.tsx`
- **Changes:** Integrate with real DICOM service
- **Performance:** Add image caching, lazy loading, viewport optimization

### Analysis Panel
- **File:** `/src/components/dashboard/AnalysisPanel.tsx`
- **Changes:** Connect to real AI analysis service
- **Real-time:** Add WebSocket for live AI processing updates

## Database Schema Requirements

### Users Table
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(50) NOT NULL,
  institution_id UUID NOT NULL,
  avatar_url VARCHAR(500),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### Studies Table
```sql
CREATE TABLE studies (
  id UUID PRIMARY KEY,
  patient_id UUID NOT NULL,
  patient_name VARCHAR(255) NOT NULL,
  patient_age INTEGER,
  patient_sex CHAR(1),
  modality VARCHAR(50) NOT NULL,
  study_date TIMESTAMP NOT NULL,
  status VARCHAR(50) NOT NULL,
  assigned_to UUID REFERENCES users(id),
  study_description TEXT,
  accession_number VARCHAR(100),
  priority VARCHAR(20),
  created_at TIMESTAMP DEFAULT NOW()
);
```

### AI_Analysis Table
```sql
CREATE TABLE ai_analysis (
  id UUID PRIMARY KEY,
  study_id UUID REFERENCES studies(id),
  model_name VARCHAR(100) NOT NULL,
  model_version VARCHAR(50) NOT NULL,
  inference_time_ms INTEGER,
  results JSONB NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);
```

## Environment Variables Required

### Backend (.env)
```bash
# Database
MONGO_URL=mongodb://localhost:27017/skolyn
DB_NAME=skolyn_clinical

# JWT
JWT_SECRET=your-super-secret-key
JWT_EXPIRES_IN=24h

# AI Service
AI_SERVICE_URL=https://ai-api.skolyn.internal
AI_API_KEY=your-ai-api-key

# DICOM Storage
DICOM_STORAGE_URL=https://storage.googleapis.com/skolyn-dicom
GCS_CREDENTIALS_PATH=/path/to/gcs-credentials.json

# Email
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=notifications@skolyn.se
SMTP_PASS=your-smtp-password
```

### Frontend (.env)
```bash
REACT_APP_BACKEND_URL=http://localhost:8001
REACT_APP_ENVIRONMENT=development
```

## Integration Steps

### Step 1: Backend API Development
1. Set up FastAPI server with proper routing
2. Implement authentication middleware
3. Create MongoDB models and connections
4. Develop all API endpoints listed above
5. Add proper error handling and validation

### Step 2: Frontend Integration
1. Replace mock services with real API calls
2. Update error handling for real API responses
3. Add proper loading states and user feedback
4. Implement proper authentication flow

### Step 3: Testing & Validation
1. Test all API endpoints with real data
2. Validate frontend-backend integration
3. Performance testing with real medical images
4. Security testing of authentication system

## Security Considerations

### Authentication
- JWT tokens with proper expiration
- Secure password hashing (bcrypt)
- Rate limiting on login attempts
- HTTPS-only in production

### Data Protection
- HIPAA compliance for medical data
- Data encryption at rest and in transit
- Proper audit logging
- Access control based on user roles

### API Security
- Input validation and sanitization
- SQL injection prevention
- XSS protection
- CORS configuration

## Performance Optimization

### Frontend
- Lazy loading of medical images
- Virtual scrolling for large study lists
- Debounced search requests
- Efficient state management with React Query

### Backend
- Database indexing on frequently queried fields
- Caching layer for AI analysis results
- Image optimization and CDN integration
- Connection pooling for database

## Current Demo Features Working

✅ **Authentication System**: Mock JWT with role-based access
✅ **Smart Worklist**: 30+ diverse patient studies with filtering
✅ **Study Viewer**: 4-panel DICOM viewer with tools and controls
✅ **AI Analysis**: Sophisticated BI-RADS classification with confidence meters
✅ **Longitudinal History**: Patient timeline with progression tracking  
✅ **Clinical Reporting**: Rich text editor with AI integration
✅ **Responsive Design**: Professional medical-grade UI
✅ **TypeScript**: Fully typed for production readiness

The frontend prototype is now complete and ready for backend integration following this contract specification.