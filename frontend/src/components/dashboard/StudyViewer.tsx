import React, { useState, useEffect } from 'react';
import { 
  Home, 
  ChevronRight, 
  Move, 
  ZoomIn, 
  Sliders, 
  Ruler, 
  PenTool,
  Play,
  Pause,
  RotateCw
} from 'lucide-react';
import { Button } from '../ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Slider } from '../ui/slider';
import { PatientStudy, DicomStudy, ViewerTool } from '../../types';
import { mockApiService } from '../../services/mockApi';

interface StudyViewerProps {
  study: PatientStudy;
}

const StudyViewer: React.FC<StudyViewerProps> = ({ study }) => {
  const [dicomStudy, setDicomStudy] = useState<DicomStudy | null>(null);
  const [activeTool, setActiveTool] = useState<ViewerTool>('pan');
  const [currentSlice, setCurrentSlice] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showXAI, setShowXAI] = useState(false);
  const [windowLevel, setWindowLevel] = useState([50]);
  const [windowWidth, setWindowWidth] = useState([400]);

  useEffect(() => {
    loadDicomStudy();
  }, [study.id]);

  const loadDicomStudy = async () => {
    try {
      const data = await mockApiService.getStudyDetails(study.id);
      setDicomStudy(data);
    } catch (error) {
      console.error('Failed to load DICOM study:', error);
    }
  };

  const tools = [
    { id: 'pan' as ViewerTool, icon: Move, label: 'Pan' },
    { id: 'zoom' as ViewerTool, icon: ZoomIn, label: 'Zoom' },
    { id: 'window-level' as ViewerTool, icon: Sliders, label: 'Window/Level' },
    { id: 'measure' as ViewerTool, icon: Ruler, label: 'Measure' },
    { id: 'annotate' as ViewerTool, icon: PenTool, label: 'Annotate' }
  ];

  const viewports = ['Sagittal', 'Axial', 'Coronal', 'XAI'];

  if (!dicomStudy) {
    return (
      <div className="flex-1 bg-gray-900 flex items-center justify-center">
        <div className="text-white text-center">
          <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p>Loading DICOM study...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-gray-900 flex flex-col">
      {/* Viewer Header */}
      <div className="h-14 bg-gray-800 border-b border-gray-700 flex items-center justify-between px-6">
        {/* Breadcrumb */}
        <div className="flex items-center space-x-2 text-gray-300 text-sm">
          <Home size={16} />
          <ChevronRight size={16} />
          <span>{study.patientName}</span>
          <ChevronRight size={16} />
          <span className="text-white">{study.modality}</span>
        </div>

        {/* Tools */}
        <div className="flex items-center space-x-2">
          {tools.map((tool) => {
            const Icon = tool.icon;
            return (
              <Button
                key={tool.id}
                variant={activeTool === tool.id ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setActiveTool(tool.id)}
                className={`
                  ${activeTool === tool.id 
                    ? 'bg-blue-600 text-white' 
                    : 'text-gray-300 hover:text-white hover:bg-gray-700'
                  }
                `}
              >
                <Icon size={16} />
              </Button>
            );
          })}
        </div>

        {/* Sequence Tabs */}
        <Tabs defaultValue="t1" className="flex items-center">
          <TabsList className="bg-gray-700">
            <TabsTrigger value="t1" className="text-gray-300 data-[state=active]:text-white">
              T1 Sagittal
            </TabsTrigger>
            <TabsTrigger value="t2" className="text-gray-300 data-[state=active]:text-white">
              T2 Axial
            </TabsTrigger>
            <TabsTrigger value="t1c" className="text-gray-300 data-[state=active]:text-white">
              T1+C Coronal
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Main Viewer Area */}
      <div className="flex-1 flex">
        {/* DICOM Viewer Grid */}
        <div className="flex-1 p-2">
          <div className="grid grid-cols-2 gap-2 h-full">
            {viewports.map((viewport, index) => (
              <div
                key={viewport}
                className="bg-black rounded-lg border border-gray-700 relative overflow-hidden"
              >
                {/* Viewport Header */}
                <div className="absolute top-2 left-2 z-10">
                  <span className="text-white text-sm font-medium bg-black bg-opacity-50 px-2 py-1 rounded">
                    {viewport}
                  </span>
                </div>

                {/* Mock DICOM Image */}
                <div className="w-full h-full flex items-center justify-center">
                  {viewport === 'XAI' && showXAI ? (
                    <div className="relative w-full h-full">
                      <div className="w-full h-full bg-gradient-to-br from-blue-900 via-purple-900 to-red-900 opacity-60"></div>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center text-white">
                          <div className="w-24 h-24 bg-red-500 bg-opacity-70 rounded-full mx-auto mb-2"></div>
                          <p className="text-sm">AI Heatmap Overlay</p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="w-full h-full bg-gray-800 flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-48 h-48 bg-gray-700 rounded-lg mx-auto mb-4 flex items-center justify-center">
                          <span className="text-gray-500 text-sm">DICOM {viewport}</span>
                        </div>
                        <p className="text-gray-400 text-sm">Slice {currentSlice + 1} / 32</p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Crosshair overlay */}
                <div className="absolute inset-0 pointer-events-none">
                  <div className="absolute top-1/2 left-0 right-0 h-px bg-yellow-400 opacity-50"></div>
                  <div className="absolute left-1/2 top-0 bottom-0 w-px bg-yellow-400 opacity-50"></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Panel - Controls */}
        <div className="w-80 bg-gray-800 border-l border-gray-700 p-4">
          <div className="space-y-6">
            {/* Slice Navigation */}
            <div>
              <h3 className="text-white text-sm font-medium mb-3">Slice Navigation</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="text-gray-300 hover:text-white"
                  >
                    {isPlaying ? <Pause size={16} /> : <Play size={16} />}
                  </Button>
                  <span className="text-gray-300 text-sm">
                    {currentSlice + 1} / 32
                  </span>
                </div>
                <Slider
                  value={[currentSlice]}
                  onValueChange={(value) => setCurrentSlice(value[0])}
                  max={31}
                  step={1}
                  className="w-full"
                />
              </div>
            </div>

            {/* Window/Level Controls */}
            <div>
              <h3 className="text-white text-sm font-medium mb-3">Window/Level</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-gray-300 text-xs">Window Level</label>
                  <Slider
                    value={windowLevel}
                    onValueChange={setWindowLevel}
                    min={-1000}
                    max={1000}
                    step={1}
                    className="w-full mt-1"
                  />
                  <span className="text-gray-400 text-xs">{windowLevel[0]}</span>
                </div>
                <div>
                  <label className="text-gray-300 text-xs">Window Width</label>
                  <Slider
                    value={windowWidth}
                    onValueChange={setWindowWidth}
                    min={1}
                    max={2000}
                    step={1}
                    className="w-full mt-1"
                  />
                  <span className="text-gray-400 text-xs">{windowWidth[0]}</span>
                </div>
              </div>
            </div>

            {/* XAI Toggle */}
            <div>
              <h3 className="text-white text-sm font-medium mb-3">AI Analysis</h3>
              <Button
                variant={showXAI ? 'default' : 'outline'}
                size="sm"
                onClick={() => setShowXAI(!showXAI)}
                className="w-full"
              >
                {showXAI ? 'Hide' : 'Show'} AI Overlay
              </Button>
            </div>

            {/* Tools Info */}
            <div>
              <h3 className="text-white text-sm font-medium mb-3">Active Tool</h3>
              <div className="text-gray-300 text-sm">
                {tools.find(t => t.id === activeTool)?.label}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Slice Scrubber */}
      <div className="h-20 bg-gray-800 border-t border-gray-700 p-2">
        <div className="flex space-x-1 overflow-x-auto h-full">
          {Array.from({ length: 32 }, (_, i) => (
            <div
              key={i}
              onClick={() => setCurrentSlice(i)}
              className={`
                flex-shrink-0 w-16 h-12 bg-gray-700 rounded cursor-pointer flex items-center justify-center
                ${i === currentSlice ? 'border-2 border-blue-500' : 'border border-gray-600'}
              `}
            >
              <span className="text-gray-300 text-xs">{i + 1}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StudyViewer;