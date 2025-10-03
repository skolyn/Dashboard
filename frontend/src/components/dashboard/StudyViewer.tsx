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
  RotateCw,
  FlipHorizontal,
  FlipVertical,
  Maximize,
  Download,
  Share
} from 'lucide-react';
import { Button } from '../ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Slider } from '../ui/slider';
import { PatientStudy, DicomStudy, ViewerTool } from '../../types';
import { mockApiService } from '../../services/mockApi';
import { useToast } from '../../hooks/use-toast';

interface StudyViewerProps {
  study: PatientStudy;
}

const StudyViewer: React.FC<StudyViewerProps> = ({ study }) => {
  const [dicomStudy, setDicomStudy] = useState<DicomStudy | null>(null);
  const [activeTool, setActiveTool] = useState<ViewerTool>('pan');
  const [currentSlice, setCurrentSlice] = useState(15);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showXAI, setShowXAI] = useState(false);
  const [windowLevel, setWindowLevel] = useState([50]);
  const [windowWidth, setWindowWidth] = useState([400]);
  const [activeSequence, setActiveSequence] = useState('t1');
  const [zoom, setZoom] = useState(100);
  const [rotation, setRotation] = useState(0);
  const [flipH, setFlipH] = useState(false);
  const [flipV, setFlipV] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    loadDicomStudy();
  }, [study.id]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentSlice(prev => (prev + 1) % 32);
      }, 150);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const loadDicomStudy = async () => {
    try {
      const data = await mockApiService.getStudyDetails(study.id);
      setDicomStudy(data);
    } catch (error) {
      console.error('Failed to load DICOM study:', error);
      toast({
        title: "Error",
        description: "Failed to load DICOM study",
        variant: "destructive"
      });
    }
  };

  const tools = [
    { id: 'pan' as ViewerTool, icon: Move, label: 'Pan', shortcut: 'M' },
    { id: 'zoom' as ViewerTool, icon: ZoomIn, label: 'Zoom', shortcut: 'Z' },
    { id: 'window-level' as ViewerTool, icon: Sliders, label: 'Window/Level', shortcut: 'W' },
    { id: 'measure' as ViewerTool, icon: Ruler, label: 'Measure', shortcut: 'R' },
    { id: 'annotate' as ViewerTool, icon: PenTool, label: 'Annotate', shortcut: 'A' }
  ];

  const sequences = [
    { id: 'pa', label: 'PA View', description: '1 image' },
    { id: 'lateral', label: 'Lateral View', description: '1 image' },
    { id: 'apical', label: 'Apical View', description: '1 image' }
  ];

  const viewports = ['PA View', 'Lateral View', 'Previous Study', 'AI Analysis'];

  const handleToolSelect = (toolId: ViewerTool) => {
    setActiveTool(toolId);
    toast({
      title: `${tools.find(t => t.id === toolId)?.label} tool selected`,
      description: `Press ${tools.find(t => t.id === toolId)?.shortcut} to quickly access this tool`,
    });
  };

  const handleZoomChange = (delta: number) => {
    setZoom(prev => Math.max(25, Math.min(400, prev + delta)));
  };

  const handleRotate = () => {
    setRotation(prev => (prev + 90) % 360);
  };

  const handleFlipHorizontal = () => {
    setFlipH(prev => !prev);
  };

  const handleFlipVertical = () => {
    setFlipV(prev => !prev);
  };

  const handleReset = () => {
    setZoom(100);
    setRotation(0);
    setFlipH(false);
    setFlipV(false);
    setWindowLevel([50]);
    setWindowWidth([400]);
    toast({
      title: "View reset",
      description: "All viewing parameters have been reset to default",
    });
  };

  const handleExport = () => {
    toast({
      title: "Exporting study",
      description: "DICOM files are being prepared for download",
    });
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast({
      title: "Link copied",
      description: "Study link has been copied to clipboard",
    });
  };

  const maxSlices = sequences.find(s => s.id === activeSequence)?.id === 't2' ? 32 : 
                   sequences.find(s => s.id === activeSequence)?.id === 't1c' ? 28 : 24;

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
                onClick={() => handleToolSelect(tool.id)}
                className={`
                  ${activeTool === tool.id 
                    ? 'bg-blue-600 text-white' 
                    : 'text-gray-300 hover:text-white hover:bg-gray-700'
                  }
                `}
                title={`${tool.label} (${tool.shortcut})`}
              >
                <Icon size={16} />
              </Button>
            );
          })}
          
          <div className="h-6 w-px bg-gray-600 mx-2" />
          
          {/* Additional Controls */}
          <Button
            variant="ghost"
            size="sm"
            onClick={handleRotate}
            className="text-gray-300 hover:text-white hover:bg-gray-700"
            title="Rotate 90°"
          >
            <RotateCw size={16} />
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={handleFlipHorizontal}
            className="text-gray-300 hover:text-white hover:bg-gray-700"
            title="Flip Horizontal"
          >
            <FlipHorizontal size={16} />
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={handleFlipVertical}
            className="text-gray-300 hover:text-white hover:bg-gray-700"
            title="Flip Vertical"
          >
            <FlipVertical size={16} />
          </Button>
          
          <div className="h-6 w-px bg-gray-600 mx-2" />
          
          <Button
            variant="ghost"
            size="sm"
            onClick={handleExport}
            className="text-gray-300 hover:text-white hover:bg-gray-700"
            title="Export Study"
          >
            <Download size={16} />
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={handleShare}
            className="text-gray-300 hover:text-white hover:bg-gray-700"
            title="Share Study"
          >
            <Share size={16} />
          </Button>
        </div>

        {/* View Tabs */}
        <Tabs value={activeSequence} onValueChange={setActiveSequence} className="flex items-center">
          <TabsList className="bg-gray-700">
            {sequences.map((seq) => (
              <TabsTrigger 
                key={seq.id}
                value={seq.id} 
                className="text-gray-300 data-[state=active]:text-white"
                title={seq.description}
              >
                {seq.label}
              </TabsTrigger>
            ))}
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
                className="bg-black rounded-lg border border-gray-700 relative overflow-hidden group"
              >
                {/* Viewport Header */}
                <div className="absolute top-2 left-2 z-10">
                  <span className="text-white text-sm font-medium bg-black bg-opacity-50 px-2 py-1 rounded">
                    {viewport}
                  </span>
                </div>

                {/* Viewport Controls */}
                <div className="absolute top-2 right-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-white hover:bg-black hover:bg-opacity-50"
                    title="Maximize"
                  >
                    <Maximize size={14} />
                  </Button>
                </div>

                {/* Mock DICOM Image */}
                <div className="w-full h-full flex items-center justify-center">
                  {viewport === 'AI Analysis' && showXAI ? (
                    <div className="relative w-full h-full">
                      <div 
                        className="w-full h-full bg-gradient-to-br from-blue-900 via-purple-900 to-red-900 opacity-60"
                        style={{
                          transform: `scale(${zoom / 100}) rotate(${rotation}deg) ${flipH ? 'scaleX(-1)' : ''} ${flipV ? 'scaleY(-1)' : ''}`
                        }}
                      ></div>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center text-white">
                          <div className="w-32 h-20 bg-red-500 bg-opacity-70 rounded-lg mx-auto mb-2 animate-pulse"></div>
                          <p className="text-sm">AI Pneumothorax Detection</p>
                          <p className="text-xs text-gray-300">Critical Finding - 45% collapse</p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="w-full h-full bg-gray-800 flex items-center justify-center">
                      <div className="text-center">
                        <div 
                          className="w-48 h-64 bg-gray-700 rounded-lg mx-auto mb-4 flex items-center justify-center transition-transform"
                          style={{
                            transform: `scale(${zoom / 100}) rotate(${rotation}deg) ${flipH ? 'scaleX(-1)' : ''} ${flipV ? 'scaleY(-1)' : ''}`
                          }}
                        >
                          <span className="text-gray-500 text-sm">Chest X-ray {viewport}</span>
                        </div>
                        <p className="text-gray-400 text-sm">
                          Slice {Math.min(currentSlice + 1, maxSlices)} / {maxSlices}
                        </p>
                        <p className="text-gray-500 text-xs">
                          Zoom: {zoom}% | WL: {windowLevel[0]} | WW: {windowWidth[0]}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Crosshair overlay */}
                <div className="absolute inset-0 pointer-events-none">
                  <div className="absolute top-1/2 left-0 right-0 h-px bg-yellow-400 opacity-50"></div>
                  <div className="absolute left-1/2 top-0 bottom-0 w-px bg-yellow-400 opacity-50"></div>
                </div>

                {/* Viewport Info */}
                <div className="absolute bottom-2 left-2 text-white text-xs bg-black bg-opacity-50 px-2 py-1 rounded">
                  <div>Patient: {study.patientName}</div>
                  <div>Series: {sequences.find(s => s.id === activeSequence)?.label}</div>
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
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="text-gray-300 hover:text-white"
                      title={isPlaying ? 'Pause' : 'Play'}
                    >
                      {isPlaying ? <Pause size={16} /> : <Play size={16} />}
                    </Button>
                    <span className="text-gray-300 text-sm">
                      {Math.min(currentSlice + 1, maxSlices)} / {maxSlices}
                    </span>
                  </div>
                  <div className="text-xs text-gray-400">
                    {isPlaying ? 'Playing' : 'Paused'}
                  </div>
                </div>
                <Slider
                  value={[Math.min(currentSlice, maxSlices - 1)]}
                  onValueChange={(value) => setCurrentSlice(value[0])}
                  max={maxSlices - 1}
                  step={1}
                  className="w-full"
                />
              </div>
            </div>

            {/* Zoom Controls */}
            <div>
              <h3 className="text-white text-sm font-medium mb-3">Zoom & Transform</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-gray-300 text-sm">Zoom: {zoom}%</span>
                  <div className="flex space-x-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleZoomChange(-25)}
                      className="text-gray-300 hover:text-white text-xs px-2"
                    >
                      -
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setZoom(100)}
                      className="text-gray-300 hover:text-white text-xs px-2"
                    >
                      1:1
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleZoomChange(25)}
                      className="text-gray-300 hover:text-white text-xs px-2"
                    >
                      +
                    </Button>
                  </div>
                </div>
                <Slider
                  value={[zoom]}
                  onValueChange={(value) => setZoom(value[0])}
                  min={25}
                  max={400}
                  step={25}
                  className="w-full"
                />
              </div>
            </div>

            {/* Window/Level Controls */}
            <div>
              <h3 className="text-white text-sm font-medium mb-3">Window/Level</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-gray-300 text-xs">Window Level: {windowLevel[0]}</label>
                  <Slider
                    value={windowLevel}
                    onValueChange={setWindowLevel}
                    min={-1000}
                    max={1000}
                    step={1}
                    className="w-full mt-1"
                  />
                </div>
                <div>
                  <label className="text-gray-300 text-xs">Window Width: {windowWidth[0]}</label>
                  <Slider
                    value={windowWidth}
                    onValueChange={setWindowWidth}
                    min={1}
                    max={2000}
                    step={1}
                    className="w-full mt-1"
                  />
                </div>
                <div className="flex space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setWindowLevel([400]);
                      setWindowWidth([1000]);
                    }}
                    className="text-xs flex-1"
                  >
                    Soft Tissue
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setWindowLevel([0]);
                      setWindowWidth([400]);
                    }}
                    className="text-xs flex-1"
                  >
                    Default
                  </Button>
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
              {showXAI && (
                <p className="text-xs text-gray-400 mt-2">
                  AI heatmap showing suspicious regions with 96.2% confidence
                </p>
              )}
            </div>

            {/* Active Tool Info */}
            <div>
              <h3 className="text-white text-sm font-medium mb-3">Active Tool</h3>
              <div className="bg-gray-700 rounded-lg p-3">
                <div className="flex items-center space-x-2 mb-2">
                  {React.createElement(tools.find(t => t.id === activeTool)?.icon || Move, { size: 16, className: "text-blue-400" })}
                  <span className="text-white text-sm font-medium">
                    {tools.find(t => t.id === activeTool)?.label}
                  </span>
                </div>
                <p className="text-gray-300 text-xs">
                  Press {tools.find(t => t.id === activeTool)?.shortcut} to quickly select this tool
                </p>
              </div>
            </div>

            {/* Reset Button */}
            <Button
              variant="outline"
              onClick={handleReset}
              className="w-full"
            >
              Reset View
            </Button>
          </div>
        </div>
      </div>

      {/* Slice Scrubber */}
      <div className="h-20 bg-gray-800 border-t border-gray-700 p-2">
        <div className="flex space-x-1 overflow-x-auto h-full">
          {Array.from({ length: maxSlices }, (_, i) => (
            <div
              key={i}
              onClick={() => setCurrentSlice(i)}
              className={`
                flex-shrink-0 w-16 h-12 bg-gray-700 rounded cursor-pointer flex items-center justify-center transition-all hover:bg-gray-600
                ${i === currentSlice ? 'border-2 border-blue-500 bg-gray-600' : 'border border-gray-600'}
              `}
              title={`Slice ${i + 1}`}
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