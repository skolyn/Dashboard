// Mock API service for Skolyn Clinical Intelligence Dashboard
import { PatientStudy, AIAnalysisResult, HistoricalStudy, DicomStudy, User, JWTPayload } from '../types';
import { 
  mockPatientStudies, 
  mockAIAnalysis, 
  mockHistoricalStudies, 
  mockDicomStudy, 
  mockUser 
} from '../mock/mockData';

// Simulate network delays
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Mock JWT token generation
export const generateMockJWT = (user: User): string => {
  const payload: JWTPayload = {
    sub: user.id,
    name: user.name,
    role: user.role,
    institution_id: user.institutionId,
    exp: Math.floor(Date.now() / 1000) + (24 * 60 * 60) // 24 hours from now
  };
  
  // Simple base64 encoding for mock JWT
  return btoa(JSON.stringify(payload));
};

// Mock authentication service
export const mockAuthService = {
  async login(email: string, password: string): Promise<{ user: User; token: string }> {
    await delay(800); // Simulate network delay
    
    if (email === 'radiologist@skolyn.se' && password === 'password') {
      const token = generateMockJWT(mockUser);
      return { user: mockUser, token };
    } else if (email === 'admin@skolyn.se' && password === 'password') {
      const adminUser: User = {
        ...mockUser,
        id: 'user-456',
        name: 'Kamran M.',
        email: 'admin@skolyn.se',
        role: 'Admin'
      };
      const token = generateMockJWT(adminUser);
      return { user: adminUser, token };
    }
    
    throw new Error('Invalid credentials');
  },

  async validateToken(token: string): Promise<boolean> {
    try {
      const payload: JWTPayload = JSON.parse(atob(token));
      return payload.exp > Math.floor(Date.now() / 1000);
    } catch {
      return false;
    }
  },

  getUserFromToken(token: string): User | null {
    try {
      const payload: JWTPayload = JSON.parse(atob(token));
      return {
        id: payload.sub,
        name: payload.name,
        email: payload.name.toLowerCase().replace(' ', '.') + '@skolyn.se',
        role: payload.role as User['role'],
        institutionId: payload.institution_id
      };
    } catch {
      return null;
    }
  }
};

// Mock API service
export const mockApiService = {
  async getPatientStudies(filters?: {
    modality?: string;
    status?: string;
    assignedTo?: string;
  }): Promise<PatientStudy[]> {
    await delay(300);
    
    let filteredStudies = [...mockPatientStudies];
    
    if (filters?.modality && filters.modality !== 'All') {
      filteredStudies = filteredStudies.filter(study => study.modality === filters.modality);
    }
    
    if (filters?.status && filters.status !== 'All') {
      filteredStudies = filteredStudies.filter(study => study.status === filters.status);
    }
    
    if (filters?.assignedTo && filters.assignedTo !== 'All') {
      filteredStudies = filteredStudies.filter(study => study.assignedTo === filters.assignedTo);
    }
    
    return filteredStudies;
  },

  async getStudyDetails(studyId: string): Promise<DicomStudy> {
    await delay(500);
    
    if (studyId === 'SKO-847261') {
      return mockDicomStudy;
    }
    
    // Return generic mock for other studies
    return {
      ...mockDicomStudy,
      studyId,
      series: mockDicomStudy.series.map(series => ({
        ...series,
        imagePaths: Array.from({ length: series.imageCount }, (_, i) => 
          `https://via.placeholder.com/512x512/1a1a1a/ffffff?text=DICOM+${i + 1}`
        )
      }))
    };
  },

  async getAIAnalysis(studyId: string): Promise<AIAnalysisResult> {
    await delay(1500); // Simulate AI processing time
    
    if (studyId === 'SKO-847261') {
      return mockAIAnalysis;
    }
    
    // Return different mock results for other studies
    const study = mockPatientStudies.find(s => s.id === studyId);
    if (!study) throw new Error('Study not found');
    
    if (study.status === 'AI Normal') {
      return {
        ...mockAIAnalysis,
        requestId: `req-${studyId}`,
        results: []
      };
    }
    
    return {
      ...mockAIAnalysis,
      requestId: `req-${studyId}`,
      results: [{
        ...mockAIAnalysis.results[0],
        classification: {
          system: 'BI-RADS',
          label: study.status === 'Urgent AI Finding' ? '5' : '4A',
          confidence: study.status === 'Urgent AI Finding' ? 0.962 : 0.742
        }
      }]
    };
  },

  async getHistoricalStudies(patientId: string): Promise<HistoricalStudy[]> {
    await delay(400);
    
    if (patientId === 'P-847261') {
      return mockHistoricalStudies;
    }
    
    return [];
  },

  async searchStudies(query: string): Promise<PatientStudy[]> {
    await delay(200);
    
    const searchTerm = query.toLowerCase();
    return mockPatientStudies.filter(study => 
      study.patientName.toLowerCase().includes(searchTerm) ||
      study.id.toLowerCase().includes(searchTerm) ||
      study.patientId.toLowerCase().includes(searchTerm)
    );
  }
};