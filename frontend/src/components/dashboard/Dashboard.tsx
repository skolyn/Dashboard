import React, { useState } from 'react';
import HeaderBar from '../layout/HeaderBar';
import LeftNavigation from '../layout/LeftNavigation';
import SmartWorklist from '../layout/SmartWorklist';
import StudyViewer from './StudyViewer';
import AnalysisPanel from './AnalysisPanel';
import { PatientStudy } from '../../types';
import { mockPatientStudies } from '../../mock/mockData';

const Dashboard: React.FC = () => {
  const [selectedStudy, setSelectedStudy] = useState<PatientStudy | null>(
    // Auto-select the first urgent study for demo
    mockPatientStudies.find(s => s.status === 'Urgent AI Finding') || null
  );

  const handleStudySelect = (study: PatientStudy) => {
    setSelectedStudy(study);
  };

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Header Bar */}
      <HeaderBar />
      
      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Navigation */}
        <LeftNavigation />
        
        {/* Smart Worklist */}
        <SmartWorklist 
          onStudySelect={handleStudySelect}
          selectedStudyId={selectedStudy?.id}
        />
        
        {/* Main Content Area */}
        <div className="flex-1 flex">
          {selectedStudy ? (
            <>
              {/* Study Viewer */}
              <StudyViewer study={selectedStudy} />
              
              {/* Analysis & Reporting Panel */}
              <AnalysisPanel study={selectedStudy} />
            </>
          ) : (
            /* Welcome State */
            <div className="flex-1 flex items-center justify-center bg-gray-100">
              <div className="text-center max-w-md">
                <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-xl">S</span>
                  </div>
                </div>
                
                <h2 className="text-2xl font-semibold text-gray-900 mb-3" style={{ fontFamily: 'Google Sans Display' }}>
                  Welcome to Skolyn
                </h2>
                
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Select a study from the worklist to begin your clinical analysis. 
                  The AI-powered insights will help accelerate your diagnostic workflow.
                </p>
                
                <div className="grid grid-cols-1 gap-4 text-left">
                  <div className="flex items-center space-x-3 p-3 bg-white rounded-lg border border-gray-200">
                    <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    </div>
                    <div>
                      <div className="text-sm font-medium text-gray-900">Urgent AI Findings</div>
                      <div className="text-xs text-gray-600">Require immediate attention</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3 p-3 bg-white rounded-lg border border-gray-200">
                    <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                    </div>
                    <div>
                      <div className="text-sm font-medium text-gray-900">AI Findings</div>
                      <div className="text-xs text-gray-600">Suspicious areas identified</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3 p-3 bg-white rounded-lg border border-gray-200">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    </div>
                    <div>
                      <div className="text-sm font-medium text-gray-900">AI Normal</div>
                      <div className="text-xs text-gray-600">No significant findings</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;