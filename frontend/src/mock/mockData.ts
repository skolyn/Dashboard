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

// Lung X-ray focused clinical scenarios - realistic cases
const lungXrayPatients = [
  // Critical Lung X-ray Cases - Urgent Findings
  {
    id: 'SKO-847261',
    patientId: 'P-847261',
    patientName: 'Anderson, Robert M.',
    patientAge: 67,
    patientSex: 'M' as const,
    modality: 'Chest X-ray' as const,
    studyDate: '2025-01-15T09:30:00Z',
    status: 'Urgent AI Finding' as const,
    assignedTo: 'Dr. Leyla Kerimova',
    studyDescription: 'Chest X-ray PA/Lateral - Suspected pneumothorax, acute dyspnea',
    accessionNumber: 'ACC-847261',
    priority: 'Urgent' as const
  },
  {
    id: 'SKO-847301',
    patientId: 'P-847301',
    patientName: 'Rodriguez, Carmen E.',
    patientAge: 58,
    patientSex: 'F' as const,
    modality: 'Chest X-ray' as const,
    studyDate: '2025-01-15T07:45:00Z',
    status: 'Urgent AI Finding' as const,
    assignedTo: 'Dr. Leyla Kerimova',
    studyDescription: 'Chest X-ray PA - Large pleural effusion, shortness of breath',
    accessionNumber: 'ACC-847301',
    priority: 'Urgent' as const
  },
  {
    id: 'SKO-847302',
    patientId: 'P-847302',
    patientName: 'Thompson, Margaret J.',
    patientAge: 72,
    patientSex: 'F' as const,
    modality: 'Chest X-ray' as const,
    studyDate: '2025-01-15T08:15:00Z',
    status: 'Urgent AI Finding' as const,
    assignedTo: 'Dr. Leyla Kerimova',
    studyDescription: 'Chest X-ray PA/Lateral - Possible lung mass, 40-pack-year smoking history',
    accessionNumber: 'ACC-847302',
    priority: 'Urgent' as const
  },

  // Moderate Lung X-ray Findings - Need attention but not critical
  {
    id: 'SKO-847262',
    patientId: 'P-847262',
    patientName: 'Chen, David L.',
    patientAge: 45,
    patientSex: 'M' as const,
    modality: 'Chest X-ray' as const,
    studyDate: '2025-01-15T10:15:00Z',
    status: 'AI Finding' as const,
    assignedTo: 'Dr. Leyla Kerimova',
    studyDescription: 'Chest X-ray PA - Pulmonary nodule, chronic cough evaluation',
    accessionNumber: 'ACC-847262',
    priority: 'High' as const
  },
  {
    id: 'SKO-847303',
    patientId: 'P-847303',
    patientName: 'Johnson, Patricia A.',
    patientAge: 54,
    patientSex: 'F' as const,
    modality: 'Chest X-ray' as const,
    studyDate: '2025-01-15T11:30:00Z',
    status: 'AI Finding' as const,
    assignedTo: 'Dr. Leyla Kerimova',
    studyDescription: 'Chest X-ray PA/Lateral - Consolidation pattern, productive cough',
    accessionNumber: 'ACC-847303',
    priority: 'High' as const
  },
  {
    id: 'SKO-847304',
    patientId: 'P-847304',
    patientName: 'Patel, Rajesh S.',
    patientAge: 39,
    patientSex: 'M' as const,
    modality: 'Chest X-ray' as const,
    studyDate: '2025-01-15T13:20:00Z',
    status: 'AI Finding' as const,
    studyDescription: 'Chest X-ray PA - Reticular opacities, occupational exposure history',
    accessionNumber: 'ACC-847304',
    priority: 'Normal' as const
  },
  {
    id: 'SKO-847305',
    patientId: 'P-847305',
    patientName: 'Williams, James K.',
    patientAge: 62,
    patientSex: 'M' as const,
    modality: 'Chest X-ray' as const,
    studyDate: '2025-01-15T14:45:00Z',
    status: 'AI Finding' as const,
    studyDescription: 'Chest X-ray PA/Lateral - Hilar lymphadenopathy, weight loss',
    accessionNumber: 'ACC-847305',
    priority: 'High' as const
  },

  // Normal Lung X-ray Studies - Clear findings
  {
    id: 'SKO-847263',
    patientId: 'P-847263',
    patientName: 'Johnson, Emily R.',
    patientAge: 28,
    patientSex: 'F' as const,
    modality: 'Chest X-ray' as const,
    studyDate: '2025-01-15T11:00:00Z',
    status: 'AI Normal' as const,
    assignedTo: 'Dr. Leyla Kerimova',
    studyDescription: 'Chest X-ray PA - Routine employment screening, healthy non-smoker',
    accessionNumber: 'ACC-847263',
    priority: 'Normal' as const
  },
  {
    id: 'SKO-847306',
    patientId: 'P-847306',
    patientName: 'Davis, Christopher M.',
    patientAge: 35,
    patientSex: 'M' as const,
    modality: 'Chest X-ray' as const,
    studyDate: '2025-01-15T15:30:00Z',
    status: 'AI Normal' as const,
    studyDescription: 'Chest X-ray PA/Lateral - Pre-operative clearance, no acute findings',
    accessionNumber: 'ACC-847306',
    priority: 'Normal' as const
  },
  {
    id: 'SKO-847307',
    patientId: 'P-847307',
    patientName: 'Wilson, Ashley T.',
    patientAge: 41,
    patientSex: 'F' as const,
    modality: 'Chest X-ray' as const,
    studyDate: '2025-01-15T16:15:00Z',
    status: 'AI Normal' as const,
    studyDescription: 'Chest X-ray PA - Follow-up pneumonia, complete resolution',
    accessionNumber: 'ACC-847307',
    priority: 'Low' as const
  }
];

// Generate additional diverse studies
const additionalStudies = Array.from({ length: 20 }, (_, i) => {
  const surnames = ['Garcia', 'Martinez', 'Brown', 'Jones', 'Miller', 'Taylor', 'Anderson', 'Thomas', 'Jackson', 'White', 'Harris', 'Martin', 'Thompson', 'Garcia', 'Martinez', 'Robinson', 'Clark', 'Rodriguez', 'Lewis', 'Lee'];
  const femaleNames = ['Emma', 'Olivia', 'Ava', 'Isabella', 'Sophia', 'Mia', 'Charlotte', 'Amelia', 'Harper', 'Evelyn'];
  const maleNames = ['Liam', 'Noah', 'Oliver', 'William', 'Elijah', 'James', 'Benjamin', 'Lucas', 'Mason', 'Ethan'];
  
  const isFemale = i % 2 === 0;
  const firstName = isFemale ? femaleNames[i % femaleNames.length] : maleNames[i % maleNames.length];
  const lastName = surnames[i % surnames.length];
  const modalities = ['Breast MRI', 'Brain MRI', 'Knee MRI', 'Chest CT'] as const;
  const statuses = ['Urgent AI Finding', 'AI Finding', 'AI Normal', 'Pending Analysis'] as const;
  const priorities = ['Urgent', 'High', 'Normal', 'Low'] as const;
  
  const studyDescriptions = {
    'Breast MRI': [
      'Bilateral Breast MRI - Annual screening',
      'Breast MRI - Contrast enhancement evaluation',
      'Breast MRI - Post-biopsy changes assessment',
      'Breast MRI - Neoadjuvant therapy monitoring',
      'Breast MRI - High-risk screening protocol'
    ],
    'Brain MRI': [
      'Brain MRI - Neurological symptoms evaluation',
      'Brain MRI - Seizure disorder follow-up',
      'Brain MRI - Cognitive decline assessment',
      'Brain MRI - Post-surgical monitoring',
      'Brain MRI - Migraine investigation'
    ],
    'Knee MRI': [
      'Knee MRI - Sports injury evaluation',
      'Knee MRI - Arthritis assessment',
      'Knee MRI - Ligament tear evaluation',
      'Knee MRI - Post-operative follow-up',
      'Knee MRI - Chronic pain investigation'
    ],
    'Chest CT': [
      'Chest CT - Pulmonary nodule follow-up',
      'Chest CT - Lung cancer screening',
      'Chest CT - Pneumonia evaluation',
      'Chest CT - Post-surgical monitoring',
      'Chest CT - Dyspnea investigation'
    ]
  };

  const modality = modalities[i % 4];
  const status = statuses[
    i < 3 ? 0 : // First 3 urgent
    i < 8 ? 1 : // Next 5 AI findings
    i < 15 ? 2 : // Next 7 normal
    3 // Rest pending
  ];

  return {
    id: `SKO-84730${8 + i}`,
    patientId: `P-84730${8 + i}`,
    patientName: `${lastName}, ${firstName} ${String.fromCharCode(65 + (i % 26))}.`,
    patientAge: 25 + (i % 55),
    patientSex: (isFemale ? 'F' : 'M') as 'F' | 'M',
    modality,
    studyDate: new Date(2025, 0, 15, 8 + (i % 10), (i * 20) % 60).toISOString(),
    status,
    assignedTo: i % 4 === 0 ? 'Dr. Leyla Kerimova' : i % 4 === 1 ? 'Dr. James Wilson' : i % 4 === 2 ? 'Dr. Sarah Chen' : undefined,
    studyDescription: studyDescriptions[modality][i % studyDescriptions[modality].length],
    accessionNumber: `ACC-84730${8 + i}`,
    priority: priorities[
      status === 'Urgent AI Finding' ? 0 :
      status === 'AI Finding' ? (i % 2 === 0 ? 1 : 2) :
      status === 'AI Normal' ? 2 :
      2
    ] as typeof priorities[number]
  };
});

export const mockPatientStudies: PatientStudy[] = [
  ...realisticPatients,
  ...additionalStudies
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