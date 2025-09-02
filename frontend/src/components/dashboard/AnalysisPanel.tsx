import React, { useState, useEffect } from 'react';
import { 
  Brain, 
  Clock, 
  TrendingUp, 
  FileText, 
  Eye, 
  CheckCircle2,
  AlertTriangle,
  Activity,
  Download,
  Send,
  RefreshCw,
  BookOpen,
  Copy,
  ExternalLink,
  Printer,
  Share,
  Save
} from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Button } from '../ui/button';
import { Progress } from '../ui/progress';
import { Badge } from '../ui/badge';
import { Textarea } from '../ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { PatientStudy, AIAnalysisResult, HistoricalStudy } from '../../types';
import { mockApiService } from '../../services/mockApi';
import { useToast } from '../../hooks/use-toast';

interface AnalysisPanelProps {
  study: PatientStudy;
}

const AnalysisPanel: React.FC<AnalysisPanelProps> = ({ study }) => {
  const [aiAnalysis, setAiAnalysis] = useState<AIAnalysisResult | null>(null);
  const [historicalStudies, setHistoricalStudies] = useState<HistoricalStudy[]>([]);
  const [isLoadingAI, setIsLoadingAI] = useState(false);
  const [isLoadingHistory, setIsLoadingHistory] = useState(false);
  const [reportText, setReportText] = useState('');
  const [selectedFeature, setSelectedFeature] = useState<string | null>(null);
  const [isDraftSaved, setIsDraftSaved] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    loadAIAnalysis();
    loadHistoricalStudies();
  }, [study.id]);

  const loadAIAnalysis = async () => {
    try {
      setIsLoadingAI(true);
      const analysis = await mockApiService.getAIAnalysis(study.id);
      setAiAnalysis(analysis);
    } catch (error) {
      console.error('Failed to load AI analysis:', error);
    } finally {
      setIsLoadingAI(false);
    }
  };

  const loadHistoricalStudies = async () => {
    try {
      setIsLoadingHistory(true);
      const history = await mockApiService.getHistoricalStudies(study.patientId);
      setHistoricalStudies(history);
    } catch (error) {
      console.error('Failed to load historical studies:', error);
    } finally {
      setIsLoadingHistory(false);
    }
  };

  const renderCertaintyMeter = (confidence: number) => {
    const percentage = Math.round(confidence * 100);
    const getColor = (conf: number) => {
      if (conf >= 0.9) return 'bg-red-500';
      if (conf >= 0.7) return 'bg-yellow-500';
      return 'bg-green-500';
    };

    return (
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-gray-700">AI Confidence</span>
          <span className="font-medium">{percentage}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div
            className={`h-3 rounded-full transition-all duration-300 ${getColor(confidence)}`}
            style={{ width: `${percentage}%` }}
          ></div>
        </div>
      </div>
    );
  };

  return (
    <div className="w-96 bg-white border-l border-gray-200 h-full">
      <Tabs defaultValue="ai-analysis" className="h-full flex flex-col">
        <div className="border-b border-gray-200 px-6 pt-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="ai-analysis" className="text-xs">AI Analysis</TabsTrigger>
            <TabsTrigger value="history" className="text-xs">History</TabsTrigger>
            <TabsTrigger value="report" className="text-xs">Report</TabsTrigger>
          </TabsList>
        </div>

        <div className="flex-1 overflow-y-auto">
          {/* AI Analysis Tab */}
          <TabsContent value="ai-analysis" className="mt-0 p-6 space-y-6">
            {isLoadingAI ? (
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                  <span className="text-sm text-gray-600">Analyzing study with AI...</span>
                </div>
                <div className="space-y-2">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="h-4 bg-gray-200 rounded animate-pulse"></div>
                  ))}
                </div>
              </div>
            ) : aiAnalysis ? (
              <>
                {/* AI Results Summary */}
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg flex items-center">
                      <Brain className="mr-2" size={20} />
                      AI Findings
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {aiAnalysis.results.length > 0 ? (
                      aiAnalysis.results.map((finding) => (
                        <div key={finding.findingId} className="space-y-3">
                          <div className="flex items-center justify-between">
                            <Badge 
                              variant={finding.classification.label === '5' ? 'destructive' : 'secondary'}
                              className="font-medium"
                            >
                              BI-RADS {finding.classification.label}
                            </Badge>
                            <span className="text-sm text-gray-600">{finding.findingType}</span>
                          </div>
                          
                          {renderCertaintyMeter(finding.classification.confidence)}
                          
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            {finding.measurements.map((measurement, idx) => (
                              <div key={idx}>
                                <span className="text-gray-600">{measurement.name}:</span>
                                <span className="font-medium ml-1">
                                  {measurement.value} {measurement.unit}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-8">
                        <CheckCircle2 className="mx-auto mb-3 text-green-500" size={32} />
                        <p className="text-sm text-gray-600">No significant findings detected</p>
                        <p className="text-xs text-gray-500 mt-1">AI analysis suggests normal study</p>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Detailed Findings */}
                {aiAnalysis.results.length > 0 && (
                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base flex items-center">
                        <Eye className="mr-2" size={18} />
                        AI Rationale
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-gray-700 leading-relaxed mb-4">
                        {aiAnalysis.results[0].xaiData.textualJustification}
                      </p>
                      
                      <div className="space-y-2">
                        <h4 className="text-sm font-medium text-gray-800">Contributing Features:</h4>
                        {aiAnalysis.results[0].xaiData.contributingFeatures.map((feature, idx) => (
                          <div key={idx} className="flex items-center justify-between text-sm">
                            <span 
                              className={`cursor-pointer hover:text-blue-600 transition-colors ${
                                selectedFeature === feature.feature ? 'text-blue-600 font-medium' : 'text-gray-700'
                              }`}
                              onClick={() => setSelectedFeature(
                                selectedFeature === feature.feature ? null : feature.feature
                              )}
                            >
                              {feature.feature}
                            </span>
                            <div className="flex items-center space-x-2">
                              <div className="w-20 bg-gray-200 rounded-full h-2">
                                <div
                                  className="bg-blue-600 h-2 rounded-full"
                                  style={{ width: `${feature.importance * 100}%` }}
                                ></div>
                              </div>
                              <span className="text-xs text-gray-500 w-8">
                                {Math.round(feature.importance * 100)}%
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Model Info */}
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center">
                      <Activity className="mr-2" size={18} />
                      Analysis Details
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Model:</span>
                      <span className="font-medium">{aiAnalysis.modelName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Version:</span>
                      <span className="font-medium">{aiAnalysis.modelVersion}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Processing Time:</span>
                      <span className="font-medium">
                        {(aiAnalysis.executionMetadata.inferenceTimeMs / 1000).toFixed(1)}s
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Analyzed:</span>
                      <span className="font-medium">
                        {new Date(aiAnalysis.executionMetadata.timestampUtc).toLocaleString()}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </>
            ) : (
              <div className="text-center py-8">
                <AlertTriangle className="mx-auto mb-3 text-gray-400" size={32} />
                <p className="text-sm text-gray-600 mb-4">Unable to load AI analysis</p>
                <div className="space-y-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={loadAIAnalysis}
                    className="w-full"
                  >
                    <RefreshCw className="mr-2" size={16} />
                    Retry Analysis
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => {
                      toast({
                        title: "Support Contacted",
                        description: "Technical support has been notified of the issue",
                      });
                    }}
                    className="w-full text-blue-600 hover:text-blue-700"
                  >
                    <ExternalLink className="mr-2" size={16} />
                    Contact Support
                  </Button>
                </div>
              </div>
            )}
          </TabsContent>

          {/* Longitudinal History Tab */}
          <TabsContent value="history" className="mt-0 p-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold flex items-center">
                  <TrendingUp className="mr-2" size={20} />
                  Patient History
                </h3>
                {historicalStudies.length > 0 && (
                  <Badge variant="secondary">{historicalStudies.length} studies</Badge>
                )}
              </div>

              {isLoadingHistory ? (
                <div className="space-y-4">
                  {[1, 2].map(i => (
                    <div key={i} className="p-4 border border-gray-200 rounded-lg animate-pulse">
                      <div className="h-4 bg-gray-200 rounded mb-2"></div>
                      <div className="h-3 bg-gray-200 rounded"></div>
                    </div>
                  ))}
                </div>
              ) : historicalStudies.length > 0 ? (
                <div className="space-y-4">
                  {/* Timeline */}
                  <div className="relative">
                    <div className="absolute left-4 top-0 bottom-0 w-px bg-gray-300"></div>
                    {historicalStudies.map((histStudy, idx) => (
                      <div key={histStudy.studyId} className="relative flex items-start space-x-4 pb-6">
                        <div className="w-8 h-8 bg-blue-100 border-2 border-blue-500 rounded-full flex items-center justify-center relative z-10">
                          <Clock size={14} className="text-blue-600" />
                        </div>
                        <Card className="flex-1">
                          <CardContent className="p-4">
                            <div className="flex justify-between items-start mb-2">
                              <span className="text-sm font-medium">
                                {new Date(histStudy.studyDate).toLocaleDateString()}
                              </span>
                              <Badge variant="outline" className="text-xs">
                                {histStudy.biRads}
                              </Badge>
                            </div>
                            <p className="text-sm text-gray-700 mb-1">{histStudy.findings}</p>
                            <p className="text-xs text-gray-500">Size: {histStudy.size}</p>
                          </CardContent>
                        </Card>
                      </div>
                    ))}
                    
                    {/* Current Study */}
                    <div className="relative flex items-start space-x-4">
                      <div className="w-8 h-8 bg-green-100 border-2 border-green-500 rounded-full flex items-center justify-center relative z-10">
                        <CheckCircle2 size={14} className="text-green-600" />
                      </div>
                      <Card className="flex-1 border-green-200">
                        <CardContent className="p-4">
                          <div className="flex justify-between items-start mb-2">
                            <span className="text-sm font-medium">
                              {new Date(study.studyDate).toLocaleDateString()}
                            </span>
                            <Badge className="text-xs bg-green-100 text-green-800">
                              Current
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-700">{study.studyDescription}</p>
                          <p className="text-xs text-gray-500">Status: {study.status}</p>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <Clock className="mx-auto mb-3 text-gray-400" size={32} />
                  <p className="text-sm text-gray-600">No historical studies found</p>
                  <p className="text-xs text-gray-500 mt-1">This appears to be the first study for this patient</p>
                </div>
              )}
            </div>
          </TabsContent>

          {/* Report Tab */}
          <TabsContent value="report" className="mt-0 p-6 space-y-6">
            <div>
              <h3 className="text-lg font-semibold flex items-center mb-4">
                <FileText className="mr-2" size={20} />
                Clinical Report
              </h3>

              {/* Report Editor */}
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    Report Content
                  </label>
                  <Textarea
                    placeholder="Enter your clinical findings and interpretation..."
                    value={reportText}
                    onChange={(e) => setReportText(e.target.value)}
                    className="min-h-[200px] text-sm"
                  />
                </div>

                {/* Quick Actions */}
                <div className="grid grid-cols-2 gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      if (aiAnalysis?.results.length) {
                        const finding = aiAnalysis.results[0];
                        const aiText = `AI Analysis: ${finding.findingType} identified with BI-RADS ${finding.classification.label} classification (${Math.round(finding.classification.confidence * 100)}% confidence). ${finding.xaiData.textualJustification}`;
                        setReportText(prev => prev + (prev ? '\n\n' : '') + aiText);
                        toast({
                          title: "AI Finding Added",
                          description: "AI analysis has been inserted into the report",
                        });
                      }
                    }}
                    disabled={!aiAnalysis?.results.length}
                  >
                    <Brain className="mr-1" size={14} />
                    Insert AI Finding
                  </Button>
                  
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      const templateText = `CLINICAL HISTORY:\n${study.studyDescription}\n\nTECHNIQUE:\n${study.modality}\n\nFINDINGS:\n\n\nIMPRESSION:\n\n\nBI-RADS ASSESSMENT:\n\nRECOMMENDAT
ION:\n`;
                      setReportText(templateText);
                      toast({
                        title: "Template Loaded",
                        description: "Standard report template has been loaded",
                      });
                    }}
                  >
                    <BookOpen className="mr-1" size={14} />
                    Load Template
                  </Button>
                  
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      navigator.clipboard.writeText(reportText);
                      toast({
                        title: "Copied to Clipboard",
                        description: "Report text has been copied",
                      });
                    }}
                    disabled={!reportText.trim()}
                  >
                    <Copy className="mr-1" size={14} />
                    Copy Text
                  </Button>
                  
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      window.print();
                    }}
                    disabled={!reportText.trim()}
                  >
                    <Printer className="mr-1" size={14} />
                    Print
                  </Button>
                </div>

                {/* Report Actions */}
                <div className="space-y-3 pt-4 border-t border-gray-200">
                  <div className="flex space-x-2">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="flex-1"
                      onClick={async () => {
                        setIsDraftSaved(true);
                        toast({
                          title: "Draft Saved",
                          description: "Report has been saved as draft",
                        });
                        setTimeout(() => setIsDraftSaved(false), 2000);
                      }}
                      disabled={!reportText.trim()}
                    >
                      <Save className="mr-2" size={16} />
                      {isDraftSaved ? 'Saved!' : 'Save Draft'}
                    </Button>
                    
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => {
                        const shareUrl = `${window.location.origin}/reports/${study.id}`;
                        navigator.clipboard.writeText(shareUrl);
                        toast({
                          title: "Share Link Copied",
                          description: "Report link copied to clipboard",
                        });
                      }}
                    >
                      <Share className="mr-2" size={16} />
                      Share
                    </Button>
                  </div>
                  
                  <Button 
                    className="bg-blue-600 hover:bg-blue-700 text-white w-full"
                    disabled={!reportText.trim() || isSubmitting}
                    onClick={async () => {
                      setIsSubmitting(true);
                      toast({
                        title: "Submitting Report",
                        description: "Report is being sent for review...",
                      });
                      
                      // Simulate submission
                      setTimeout(() => {
                        setIsSubmitting(false);
                        toast({
                          title: "Report Submitted",
                          description: "Report has been sent for radiologist review",
                        });
                      }, 2000);
                    }}
                  >
                    <Send className="mr-2" size={16} />
                    {isSubmitting ? 'Submitting...' : 'Submit for Review'}
                  </Button>
                </div>
              </div>
            </div>
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
};

export default AnalysisPanel;