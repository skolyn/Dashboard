// Core TypeScript type definitions for Skolyn Clinical Intelligence Dashboard

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'Radiologist' | 'Admin' | 'Technician';
  institutionId: string;
  avatar?: string;
}

export interface JWTPayload {
  sub: string;
  name: string;
  role: string;
  institution_id: string;
  exp: number;
}

export interface PatientStudy {
  id: string;
  patientId: string;
  patientName: string;
  patientAge: number;
  patientSex: 'M' | 'F';
  modality: 'Breast MRI' | 'Brain MRI' | 'Knee MRI' | 'Chest CT';
  studyDate: string;
  status: 'Urgent AI Finding' | 'AI Finding' | 'AI Normal' | 'Pending Analysis';
  assignedTo?: string;
  studyDescription: string;
  accessionNumber: string;
  priority: 'Urgent' | 'High' | 'Normal' | 'Low';
}

export interface AIFinding {
  findingId: string;
  findingType: string;
  coordinates: {
    type: '3D_BOUNDING_BOX';
    values: number[][];
  };
  classification: {
    system: 'BI-RADS';
    label: string;
    confidence: number;
  };
  measurements: Array<{
    name: string;
    value: number;
    unit: string;
  }>;
  xaiData: {
    heatmapGcsUri: string;
    textualJustification: string;
    contributingFeatures: Array<{
      feature: string;
      importance: number;
    }>;
  };
}

export interface AIAnalysisResult {
  requestId: string;
  modelName: string;
  modelVersion: string;
  executionMetadata: {
    inferenceTimeMs: number;
    timestampUtc: string;
  };
  results: AIFinding[];
}

export interface HistoricalStudy {
  studyId: string;
  studyDate: string;
  findings: string;
  biRads: string;
  size: string;
  status: string;
}

export interface DicomSeries {
  seriesId: string;
  seriesDescription: string;
  modality: string;
  imageCount: number;
  imagePaths: string[];
}

export interface DicomStudy {
  studyId: string;
  patientId: string;
  studyDate: string;
  studyDescription: string;
  series: DicomSeries[];
}

export interface Notification {
  id: string;
  type: 'urgent' | 'normal' | 'info';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
}

export type ViewerTool = 'pan' | 'zoom' | 'window-level' | 'measure' | 'annotate';

export interface MeasurementAnnotation {
  id: string;
  type: 'line' | 'angle' | 'area';
  coordinates: number[];
  value: number;
  unit: string;
}