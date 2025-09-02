// Comprehensive mock data for Skolyn Clinical Intelligence Dashboard
import { PatientStudy, AIAnalysisResult, HistoricalStudy, DicomStudy, Notification, User } from '../types';

export const mockUser: User = {
  id: 'user-123',
  name: 'Dr. Leyla Kerimova',
  email: 'radiologist@skolyn.se',
  role: 'Radiologist',
  institutionId: 'inst-abc',
  avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop&crop=face'
};

export const mockPatientStudies: PatientStudy[] = [
  {
    id: 'SKO-847261',
    patientId: 'P-847261',
    patientName: 'Anderson, Sarah M.',
    patientAge: 42,
    patientSex: 'F',
    modality: 'Breast MRI',
    studyDate: '2025-01-15T09:30:00Z',
    status: 'Urgent AI Finding',
    assignedTo: 'Dr. Leyla Kerimova',
    studyDescription: 'Bilateral Breast MRI with Contrast',
    accessionNumber: 'ACC-847261',
    priority: 'Urgent'
  },
  {
    id: 'SKO-847262',
    patientId: 'P-847262',
    patientName: 'Chen, Maria L.',
    patientAge: 35,
    patientSex: 'F',
    modality: 'Breast MRI',
    studyDate: '2025-01-15T10:15:00Z',
    status: 'AI Finding',
    assignedTo: 'Dr. Leyla Kerimova',
    studyDescription: 'Bilateral Breast MRI with Contrast',
    accessionNumber: 'ACC-847262',
    priority: 'High'
  },
  {
    id: 'SKO-847263',
    patientId: 'P-847263',
    patientName: 'Johnson, Emily R.',
    patientAge: 28,
    patientSex: 'F',
    modality: 'Breast MRI',
    studyDate: '2025-01-15T11:00:00Z',
    status: 'AI Normal',
    assignedTo: 'Dr. Leyla Kerimova',
    studyDescription: 'Bilateral Breast MRI with Contrast',
    accessionNumber: 'ACC-847263',
    priority: 'Normal'
  },
  {
    id: 'SKO-847264',
    patientId: 'P-847264',
    patientName: 'Williams, Jessica A.',
    patientAge: 55,
    patientSex: 'F',
    modality: 'Brain MRI',
    studyDate: '2025-01-15T14:20:00Z',
    status: 'Pending Analysis',
    studyDescription: 'Brain MRI with and without Contrast',
    accessionNumber: 'ACC-847264',
    priority: 'Normal'
  },
  // Additional diverse mock studies
  ...Array.from({ length: 26 }, (_, i) => ({
    id: `SKO-84726${5 + i}`,
    patientId: `P-84726${5 + i}`,
    patientName: `Patient-${5 + i}, Test${String.fromCharCode(65 + (i % 26))}.`,
    patientAge: 25 + (i % 50),
    patientSex: (i % 2 === 0 ? 'F' : 'M') as 'F' | 'M',
    modality: (['Breast MRI', 'Brain MRI', 'Knee MRI', 'Chest CT'] as const)[i % 4],
    studyDate: new Date(2025, 0, 15, 8 + (i % 8), (i * 15) % 60).toISOString(),
    status: (['Urgent AI Finding', 'AI Finding', 'AI Normal', 'Pending Analysis'] as const)[
      i < 5 ? 0 : i < 12 ? 1 : i < 20 ? 2 : 3
    ],
    assignedTo: i % 3 === 0 ? 'Dr. Leyla Kerimova' : undefined,
    studyDescription: `${(['Breast MRI', 'Brain MRI', 'Knee MRI', 'Chest CT'] as const)[i % 4]} Study`,
    accessionNumber: `ACC-84726${5 + i}`,
    priority: (['Urgent', 'High', 'Normal', 'Low'] as const)[i % 4]
  }))
];

export const mockAIAnalysis: AIAnalysisResult = {
  requestId: 'a1b2c3d4-e5f6-7890-1234-567890abcdef',
  modelName: 'skolyn-breast-classifier',
  modelVersion: 'v1.0.0-mvp',
  executionMetadata: {
    inferenceTimeMs: 12540,
    timestampUtc: '2025-01-15T14:30:00Z'
  },
  results: [
    {
      findingId: 'f1a2b3c4-d5e6-f789-0123-456789abcdef',
      findingType: 'Mass',
      coordinates: {
        type: '3D_BOUNDING_BOX',
        values: [[128, 150, 78], [145, 165, 92]]
      },
      classification: {
        system: 'BI-RADS',
        label: '5',
        confidence: 0.962
      },
      measurements: [
        { name: 'Longest Diameter', value: 17.3, unit: 'mm' },
        { name: 'Volume', value: 2.8, unit: 'cm³' }
      ],
      xaiData: {
        heatmapGcsUri: '/mock_assets/heatmaps/case1_heatmap.nii.gz',
        textualJustification: 'The classification is based on the presence of highly suspicious features, including spiculated margins and a Type 3 (washout) enhancement kinetic profile, which are strongly correlated with malignancy.',
        contributingFeatures: [
          { feature: 'Margin Spiculation', importance: 0.75 },
          { feature: 'Enhancement Kinetics', importance: 0.20 },
          { feature: 'Internal Heterogeneity', importance: 0.05 }
        ]
      }
    }
  ]
};

export const mockHistoricalStudies: HistoricalStudy[] = [
  {
    studyId: 'SKO-745123',
    studyDate: '2024-07-15T10:00:00Z',
    findings: 'BI-RADS 3 (Probably Benign)',
    biRads: '3',
    size: '1.2 cm',
    status: 'Completed'
  },
  {
    studyId: 'SKO-796456',
    studyDate: '2024-10-15T14:30:00Z',
    findings: 'BI-RADS 4A (Low Suspicion)',
    biRads: '4A',
    size: '1.4 cm',
    status: 'Completed'
  }
];

export const mockDicomStudy: DicomStudy = {
  studyId: 'SKO-847261',
  patientId: 'P-847261',
  studyDate: '2025-01-15T09:30:00Z',
  studyDescription: 'Bilateral Breast MRI with Contrast',
  series: [
    {
      seriesId: 'SER-001',
      seriesDescription: 'T1 Sagittal',
      modality: 'MR',
      imageCount: 24,
      imagePaths: Array.from({ length: 24 }, (_, i) => `/mock_assets/dicom/t1_sag_${i + 1}.png`)
    },
    {
      seriesId: 'SER-002',
      seriesDescription: 'T2 Axial',
      modality: 'MR',
      imageCount: 32,
      imagePaths: Array.from({ length: 32 }, (_, i) => `/mock_assets/dicom/t2_ax_${i + 1}.png`)
    },
    {
      seriesId: 'SER-003',
      seriesDescription: 'T1+C Coronal',
      modality: 'MR',
      imageCount: 28,
      imagePaths: Array.from({ length: 28 }, (_, i) => `/mock_assets/dicom/t1c_cor_${i + 1}.png`)
    }
  ]
};

export const mockNotifications: Notification[] = [
  {
    id: 'notif-1',
    type: 'urgent',
    title: 'Urgent AI Finding',
    message: 'Patient Anderson, Sarah M. - BI-RADS 5 classification requires immediate attention',
    timestamp: '2025-01-15T14:30:00Z',
    read: false
  },
  {
    id: 'notif-2',
    type: 'normal',
    title: 'Analysis Complete',
    message: 'Patient Chen, Maria L. - AI analysis completed with BI-RADS 4A finding',
    timestamp: '2025-01-15T13:45:00Z',
    read: false
  },
  {
    id: 'notif-3',
    type: 'info',
    title: 'System Update',
    message: 'Skolyn AI model updated to v1.0.1-patch',
    timestamp: '2025-01-15T08:00:00Z',
    read: true
  }
];