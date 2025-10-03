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

// Generate additional chest X-ray studies with realistic clinical scenarios
const additionalChestStudies = Array.from({ length: 22 }, (_, i) => {
  const surnames = ['Garcia', 'Martinez', 'Brown', 'Jones', 'Miller', 'Taylor', 'Anderson', 'Thomas', 'Jackson', 'White', 'Harris', 'Martin', 'Thompson', 'Robinson', 'Clark', 'Rodriguez', 'Lewis', 'Lee', 'Walker', 'Hall', 'Allen', 'Young'];
  const femaleNames = ['Emma', 'Olivia', 'Ava', 'Isabella', 'Sophia', 'Charlotte', 'Amelia', 'Harper', 'Evelyn', 'Elizabeth', 'Sofia', 'Victoria'];
  const maleNames = ['Liam', 'Noah', 'Oliver', 'William', 'Elijah', 'James', 'Benjamin', 'Lucas', 'Mason', 'Ethan', 'Alexander', 'Daniel'];
  
  const isFemale = i % 3 !== 0; // More male patients as lung diseases are more common in males
  const firstName = isFemale ? femaleNames[i % femaleNames.length] : maleNames[i % maleNames.length];
  const lastName = surnames[i % surnames.length];
  const statuses = ['Urgent AI Finding', 'AI Finding', 'AI Normal', 'Pending Analysis'] as const;
  const priorities = ['Urgent', 'High', 'Normal', 'Low'] as const;
  
  // Chest X-ray specific clinical descriptions
  const chestXrayDescriptions = [
    'Chest X-ray PA - Chronic cough evaluation, smoking history',
    'Chest X-ray PA/Lateral - Dyspnea workup, possible COPD',
    'Chest X-ray PA - Routine annual physical examination',
    'Chest X-ray PA/Lateral - Post-treatment tuberculosis follow-up',
    'Chest X-ray PA - Pre-operative clearance for surgery',
    'Chest X-ray PA/Lateral - Chest pain evaluation, rule out pneumonia',
    'Chest X-ray PA - Employment screening, asbestos exposure history',
    'Chest X-ray PA/Lateral - Follow-up lung nodule, stable appearance',
    'Chest X-ray PA - Post-antibiotic pneumonia treatment',
    'Chest X-ray PA/Lateral - Hemoptysis evaluation, concern for malignancy',
    'Chest X-ray PA - Routine screening, high-risk smoker',
    'Chest X-ray PA/Lateral - Shortness of breath, heart failure assessment',
    'Chest X-ray PA - Contact tuberculosis screening',
    'Chest X-ray PA/Lateral - Chronic bronchitis exacerbation',
    'Chest X-ray PA - Occupational pneumoconiosis surveillance',
    'Chest X-ray PA/Lateral - Post-trauma rib fracture evaluation',
    'Chest X-ray PA - Fever and productive cough, possible pneumonia',
    'Chest X-ray PA/Lateral - Lung cancer screening, family history',
    'Chest X-ray PA - Post-chemotherapy treatment monitoring',
    'Chest X-ray PA/Lateral - Interstitial lung disease follow-up',
    'Chest X-ray PA - Immigration medical examination',
    'Chest X-ray PA/Lateral - Post-surgical lobectomy follow-up'
  ];

  const status = statuses[
    i < 2 ? 0 : // First 2 urgent
    i < 7 ? 1 : // Next 5 AI findings  
    i < 16 ? 2 : // Next 9 normal
    3 // Rest pending
  ];

  const radiologists = ['Dr. Leyla Kerimova', 'Dr. James Wilson', 'Dr. Sarah Chen', 'Dr. Michael Rodriguez'];

  return {
    id: `SKO-84730${8 + i}`,
    patientId: `P-84730${8 + i}`,
    patientName: `${lastName}, ${firstName} ${String.fromCharCode(65 + (i % 26))}.`,
    patientAge: 25 + (i % 55),
    patientSex: (isFemale ? 'F' : 'M') as 'F' | 'M',
    modality: 'Chest X-ray' as const,
    studyDate: new Date(2025, 0, 15, 7 + (i % 12), (i * 25) % 60).toISOString(),
    status,
    assignedTo: i % 5 === 0 ? radiologists[i % 4] : undefined,
    studyDescription: chestXrayDescriptions[i % chestXrayDescriptions.length],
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
  ...lungXrayPatients,
  ...additionalChestStudies
];

// Multiple AI analysis scenarios for different chest X-ray findings
export const mockAIAnalysisResults = {
  'SKO-847261': { // Pneumothorax case
    requestId: 'a1b2c3d4-e5f6-7890-1234-567890abcdef',
    modelName: 'skolyn-chest-ai',
    modelVersion: 'v3.2.1-cxr',
    executionMetadata: {
      inferenceTimeMs: 6840,
      timestampUtc: '2025-01-15T14:30:00Z'
    },
    results: [
      {
        findingId: 'f1a2b3c4-d5e6-f789-0123-456789abcdef',
        findingType: 'Tension Pneumothorax',
        coordinates: {
          type: '3D_BOUNDING_BOX',
          values: [[245, 120, 0], [380, 280, 1]]
        },
        classification: {
          system: 'Emergency Triage',
          label: 'Critical - Immediate',
          confidence: 0.947
        },
        measurements: [
          { name: 'Pneumothorax Size', value: 45, unit: '%' },
          { name: 'Mediastinal Shift', value: 2.3, unit: 'cm' },
          { name: 'Affected Lung Volume', value: 52, unit: '%' }
        ],
        xaiData: {
          heatmapGcsUri: '/mock_assets/heatmaps/pneumothorax_heatmap.png',
          textualJustification: 'Critical tension pneumothorax detected with high confidence. The AI identified absent lung markings in the right hemithorax, clear pleural line separation, mediastinal shift to the left, and tracheal deviation. Immediate chest tube decompression required.',
          contributingFeatures: [
            { feature: 'Pleural Line Visualization', importance: 0.42 },
            { feature: 'Mediastinal Shift Detection', importance: 0.28 },
            { feature: 'Absent Lung Markings', importance: 0.18 },
            { feature: 'Tracheal Deviation', importance: 0.12 }
          ]
        }
      }
    ]
  },
  'SKO-847301': { // Pleural effusion case
    requestId: 'b2c3d4e5-f6g7-8901-2345-678901bcdef2',
    modelName: 'skolyn-chest-ai',
    modelVersion: 'v3.2.1-cxr',
    executionMetadata: {
      inferenceTimeMs: 7120,
      timestampUtc: '2025-01-15T14:30:00Z'
    },
    results: [
      {
        findingId: 'f2b3c4d5-e6f7-8901-2345-678901bcdef2',
        findingType: 'Large Pleural Effusion',
        coordinates: {
          type: '3D_BOUNDING_BOX',
          values: [[180, 280, 0], [320, 480, 1]]
        },
        classification: {
          system: 'Emergency Triage',
          label: 'Urgent - Same Day',
          confidence: 0.912
        },
        measurements: [
          { name: 'Effusion Height', value: 8.5, unit: 'cm' },
          { name: 'Estimated Volume', value: 1200, unit: 'mL' },
          { name: 'Lung Compression', value: 35, unit: '%' }
        ],
        xaiData: {
          heatmapGcsUri: '/mock_assets/heatmaps/effusion_heatmap.png',
          textualJustification: 'Large right pleural effusion with significant lung compression. Meniscus sign present at costophrenic angle. Contralateral mediastinal shift indicates significant fluid accumulation requiring thoracentesis.',
          contributingFeatures: [
            { feature: 'Meniscus Sign Detection', importance: 0.45 },
            { feature: 'Costophrenic Angle Blunting', importance: 0.32 },
            { feature: 'Mediastinal Shift', importance: 0.23 }
          ]
        }
      }
    ]
  },
  'SKO-847302': { // Lung mass case
    requestId: 'c3d4e5f6-g7h8-9012-3456-789012cdef34',
    modelName: 'skolyn-chest-ai',
    modelVersion: 'v3.2.1-cxr',
    executionMetadata: {
      inferenceTimeMs: 9340,
      timestampUtc: '2025-01-15T14:30:00Z'
    },
    results: [
      {
        findingId: 'f3c4d5e6-f7g8-9012-3456-789012cdef34',
        findingType: 'Pulmonary Mass',
        coordinates: {
          type: '3D_BOUNDING_BOX',
          values: [[290, 180, 0], [340, 230, 1]]
        },
        classification: {
          system: 'Lung-RADS',
          label: '4X - Suspicious',
          confidence: 0.856
        },
        measurements: [
          { name: 'Mass Diameter', value: 4.2, unit: 'cm' },
          { name: 'Spiculation Index', value: 0.73, unit: 'ratio' },
          { name: 'Density', value: 45, unit: 'HU equivalent' }
        ],
        xaiData: {
          heatmapGcsUri: '/mock_assets/heatmaps/mass_heatmap.png',
          textualJustification: 'Spiculated mass in right upper lobe with irregular borders and surrounding ground-glass opacity. Morphology highly suspicious for primary lung malignancy. Recommend urgent CT chest with contrast and tissue sampling.',
          contributingFeatures: [
            { feature: 'Spiculated Margins', importance: 0.48 },
            { feature: 'Irregular Shape', importance: 0.31 },
            { feature: 'Size Criteria', importance: 0.21 }
          ]
        }
      }
    ]
  },
  'SKO-847262': { // Pulmonary nodule case
    requestId: 'd4e5f6g7-h8i9-0123-4567-890123def456',
    modelName: 'skolyn-chest-ai',
    modelVersion: 'v3.2.1-cxr',
    executionMetadata: {
      inferenceTimeMs: 5240,
      timestampUtc: '2025-01-15T14:30:00Z'
    },
    results: [
      {
        findingId: 'f4d5e6f7-g8h9-0123-4567-890123def456',
        findingType: 'Pulmonary Nodule',
        coordinates: {
          type: '3D_BOUNDING_BOX',
          values: [[220, 190, 0], [235, 205, 1]]
        },
        classification: {
          system: 'Lung-RADS',
          label: '3 - Probably Benign',
          confidence: 0.742
        },
        measurements: [
          { name: 'Nodule Diameter', value: 1.2, unit: 'cm' },
          { name: 'Roundness Factor', value: 0.89, unit: 'ratio' },
          { name: 'Edge Smoothness', value: 0.76, unit: 'score' }
        ],
        xaiData: {
          heatmapGcsUri: '/mock_assets/heatmaps/nodule_heatmap.png',
          textualJustification: 'Well-circumscribed round nodule in left mid-lung zone. Smooth margins and homogeneous density suggest benign etiology. Recommend 6-month follow-up chest X-ray or low-dose CT for stability assessment.',
          contributingFeatures: [
            { feature: 'Smooth Margins', importance: 0.52 },
            { feature: 'Round Morphology', importance: 0.28 },
            { feature: 'Size Assessment', importance: 0.20 }
          ]
        }
      }
    ]
  }
};

// Default analysis for backward compatibility
export const mockAIAnalysis: AIAnalysisResult = mockAIAnalysisResults['SKO-847261'];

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