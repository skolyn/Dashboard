import React, { useState } from 'react';
import { X, Upload, FileImage, CheckCircle, AlertCircle, Folder, Activity, Scan, Heart } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card, CardContent } from '../ui/card';
import { Progress } from '../ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';

interface UploadStudyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const UploadStudyModal: React.FC<UploadStudyModalProps> = ({ isOpen, onClose }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedModality, setSelectedModality] = useState('');
  const [patientName, setPatientName] = useState('');
  const [patientId, setPatientId] = useState('');
  const [studyDescription, setStudyDescription] = useState('');
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'uploading' | 'success' | 'error'>('idle');
  const [dragActive, setDragActive] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

  const modalities = [
    { value: 'chest-xray', label: 'Chest X-ray', icon: 'Activity' },
    { value: 'chest-ct', label: 'Chest CT', icon: 'Scan' },
    { value: 'chest-mri', label: 'Chest MRI', icon: 'Heart' }
  ];

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const files = Array.from(e.dataTransfer.files);
      setSelectedFiles(files);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      setSelectedFiles(files);
    }
  };

  const simulateUpload = () => {
    setUploadStatus('uploading');
    setUploadProgress(0);

    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setUploadStatus('success');
          setTimeout(() => setCurrentStep(3), 500);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 200);
  };

  const resetModal = () => {
    setCurrentStep(1);
    setSelectedModality('');
    setPatientName('');
    setPatientId('');
    setStudyDescription('');
    setUploadProgress(0);
    setUploadStatus('idle');
    setSelectedFiles([]);
  };

  const handleClose = () => {
    resetModal();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <Card className="w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-semibold" style={{ fontFamily: 'Google Sans Display' }}>
            Upload New Study
          </h2>
          <Button variant="ghost" size="sm" onClick={handleClose}>
            <X size={20} />
          </Button>
        </div>

        <CardContent className="p-6">
          {/* Progress Steps */}
          <div className="flex items-center justify-center mb-8">
            {[1, 2, 3].map((step) => (
              <React.Fragment key={step}>
                <div className={`
                  w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium
                  ${currentStep >= step 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-gray-200 text-gray-500'
                  }
                `}>
                  {step}
                </div>
                {step < 3 && (
                  <div className={`
                    w-16 h-0.5 mx-2
                    ${currentStep > step ? 'bg-blue-600' : 'bg-gray-200'}
                  `} />
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Step 1: Study Information */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium mb-4">Study Information</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="patient-name">Patient Name</Label>
                    <Input
                      id="patient-name"
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                      placeholder="Enter patient name"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="patient-id">Patient ID</Label>
                    <Input
                      id="patient-id"
                      value={patientId}
                      onChange={(e) => setPatientId(e.target.value)}
                      placeholder="Enter patient ID"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="study-description">Study Description</Label>
                  <Input
                    id="study-description"
                    value={studyDescription}
                    onChange={(e) => setStudyDescription(e.target.value)}
                    placeholder="Enter study description"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Select Modality</Label>
                  <div className="grid grid-cols-1 gap-3">
                    {modalities.map((modality) => {
                      const IconComponent = modality.icon === 'Activity' ? Activity : 
                                            modality.icon === 'Scan' ? Scan :
                                            Heart;
                      return (
                        <button
                          key={modality.value}
                          onClick={() => setSelectedModality(modality.value)}
                          className={`
                            p-4 rounded-lg border-2 text-left transition-all flex items-center space-x-3
                            ${selectedModality === modality.value
                              ? 'border-blue-500 bg-blue-50'
                              : 'border-gray-200 hover:border-gray-300'
                            }
                          `}
                        >
                          <IconComponent size={24} className="text-blue-600" />
                          <div className="font-medium text-sm">{modality.label}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="flex justify-end space-x-3">
                <Button variant="outline" onClick={handleClose}>
                  Cancel
                </Button>
                <Button 
                  onClick={() => setCurrentStep(2)}
                  disabled={!selectedModality || !patientName || !patientId}
                >
                  Next Step
                </Button>
              </div>
            </div>
          )}

          {/* Step 2: File Upload */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium mb-4">Upload DICOM Files</h3>
                
                <div
                  className={`
                    border-2 border-dashed rounded-lg p-8 text-center transition-colors
                    ${dragActive ? 'border-blue-500 bg-blue-50' : 'border-gray-300'}
                    ${selectedFiles.length > 0 ? 'border-green-500 bg-green-50' : ''}
                  `}
                  onDragEnter={handleDrag}
                  onDragLeave={handleDrag}
                  onDragOver={handleDrag}
                  onDrop={handleDrop}
                >
                  {selectedFiles.length > 0 ? (
                    <div className="space-y-3">
                      <CheckCircle className="w-12 h-12 text-green-500 mx-auto" />
                      <div>
                        <p className="text-lg font-medium text-green-700">
                          {selectedFiles.length} file(s) selected
                        </p>
                        <div className="mt-2 space-y-1">
                          {selectedFiles.slice(0, 3).map((file, index) => (
                            <p key={index} className="text-sm text-gray-600">
                              {file.name} ({(file.size / 1024 / 1024).toFixed(1)} MB)
                            </p>
                          ))}
                          {selectedFiles.length > 3 && (
                            <p className="text-sm text-gray-500">
                              ...and {selectedFiles.length - 3} more files
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <Upload className="w-12 h-12 text-gray-400 mx-auto" />
                      <div>
                        <p className="text-lg font-medium text-gray-700">
                          Drop DICOM files here
                        </p>
                        <p className="text-gray-500">
                          or click to browse your files
                        </p>
                      </div>
                    </div>
                  )}
                  
                  <input
                    type="file"
                    multiple
                    accept=".dcm,.dicom"
                    onChange={handleFileSelect}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                </div>

                {uploadStatus === 'uploading' && (
                  <div className="mt-4 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Uploading files...</span>
                      <span>{Math.round(uploadProgress)}%</span>
                    </div>
                    <Progress value={uploadProgress} className="w-full" />
                  </div>
                )}
              </div>

              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setCurrentStep(1)}>
                  Back
                </Button>
                <div className="space-x-3">
                  <Button variant="outline" onClick={handleClose}>
                    Cancel
                  </Button>
                  <Button 
                    onClick={simulateUpload}
                    disabled={selectedFiles.length === 0 || uploadStatus === 'uploading'}
                  >
                    Upload Files
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Success */}
          {currentStep === 3 && (
            <div className="text-center space-y-6">
              <CheckCircle className="w-16 h-16 text-green-500 mx-auto" />
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Upload Successful!
                </h3>
                <p className="text-gray-600">
                  Your study has been uploaded and is now being processed by our AI system.
                </p>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-4 text-left">
                <h4 className="font-medium text-gray-900 mb-2">Study Details:</h4>
                <div className="space-y-1 text-sm text-gray-600">
                  <p><strong>Patient:</strong> {patientName} ({patientId})</p>
                  <p><strong>Modality:</strong> {modalities.find(m => m.value === selectedModality)?.label}</p>
                  <p><strong>Files:</strong> {selectedFiles.length} DICOM files</p>
                  <p><strong>Status:</strong> Processing...</p>
                </div>
              </div>

              <div className="space-x-3">
                <Button variant="outline" onClick={handleClose}>
                  Close
                </Button>
                <Button onClick={() => {
                  handleClose();
                  // Could navigate to the new study here
                }}>
                  View Study
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default UploadStudyModal;