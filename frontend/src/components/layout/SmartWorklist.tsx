import React, { useState, useEffect } from 'react';
import { Search, Filter, RefreshCw, Clock, AlertTriangle, CheckCircle, Circle } from 'lucide-react';
import { Input } from '../ui/input';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '../ui/select';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { PatientStudy } from '../../types';
import { mockApiService } from '../../services/mockApi';

interface SmartWorklistProps {
  onStudySelect: (study: PatientStudy) => void;
  selectedStudyId?: string;
}

const SmartWorklist: React.FC<SmartWorklistProps> = ({ onStudySelect, selectedStudyId }) => {
  const [studies, setStudies] = useState<PatientStudy[]>([]);
  const [filteredStudies, setFilteredStudies] = useState<PatientStudy[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [modalityFilter, setModalityFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [assignedToFilter, setAssignedToFilter] = useState('All');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadStudies();
  }, [modalityFilter, statusFilter, assignedToFilter]);

  useEffect(() => {
    filterStudies();
  }, [studies, searchQuery]);

  const loadStudies = async () => {
    try {
      setIsLoading(true);
      const filters = {
        modality: modalityFilter !== 'All' ? modalityFilter : undefined,
        status: statusFilter !== 'All' ? statusFilter : undefined,
        assignedTo: assignedToFilter !== 'All' ? assignedToFilter : undefined
      };
      const data = await mockApiService.getPatientStudies(filters);
      setStudies(data);
    } catch (error) {
      console.error('Failed to load studies:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const filterStudies = () => {
    if (!searchQuery.trim()) {
      setFilteredStudies(studies);
      return;
    }

    const filtered = studies.filter(study =>
      study.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      study.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      study.patientId.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setFilteredStudies(filtered);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Urgent AI Finding':
        return <AlertTriangle size={16} className="text-red-500" />;
      case 'AI Finding':
        return <AlertTriangle size={16} className="text-yellow-500" />;
      case 'AI Normal':
        return <CheckCircle size={16} className="text-green-500" />;
      default:
        return <Circle size={16} className="text-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Urgent AI Finding':
        return 'bg-red-500';
      case 'AI Finding':
        return 'bg-yellow-500';
      case 'AI Normal':
        return 'bg-green-500';
      default:
        return 'bg-gray-400';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="w-96 bg-white border-r border-gray-200 flex flex-col h-full">
      {/* Header */}
      <div className="p-6 border-b border-gray-200">
        <h2 className="text-xl font-semibold text-gray-900 mb-4" style={{ fontFamily: 'Google Sans Display' }}>
          Smart Worklist
        </h2>
        
        {/* Search */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
          <Input
            placeholder="Search studies..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 h-10"
          />
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 gap-3">
          <Select value={modalityFilter} onValueChange={setModalityFilter}>
            <SelectTrigger className="h-10">
              <SelectValue placeholder="Modality" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All Modalities</SelectItem>
              <SelectItem value="Breast MRI">Breast MRI</SelectItem>
              <SelectItem value="Brain MRI">Brain MRI</SelectItem>
              <SelectItem value="Knee MRI">Knee MRI</SelectItem>
              <SelectItem value="Chest CT">Chest CT</SelectItem>
            </SelectContent>
          </Select>

          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="h-10">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All Statuses</SelectItem>
              <SelectItem value="Urgent AI Finding">Urgent AI Finding</SelectItem>
              <SelectItem value="AI Finding">AI Finding</SelectItem>
              <SelectItem value="AI Normal">AI Normal</SelectItem>
              <SelectItem value="Pending Analysis">Pending Analysis</SelectItem>
            </SelectContent>
          </Select>

          <Select value={assignedToFilter} onValueChange={setAssignedToFilter}>
            <SelectTrigger className="h-10">
              <SelectValue placeholder="Assigned To" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All Radiologists</SelectItem>
              <SelectItem value="Dr. Leyla Kerimova">Dr. Leyla Kerimova</SelectItem>
              <SelectItem value="Unassigned">Unassigned</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Study List */}
      <div className="flex-1 overflow-y-auto">
        {isLoading ? (
          <div className="p-6">
            <div className="space-y-4">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="animate-pulse">
                  <div className="h-20 bg-gray-200 rounded-lg"></div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="p-4 space-y-2">
            {filteredStudies.map((study) => (
              <div
                key={study.id}
                onClick={() => onStudySelect(study)}
                className={`
                  p-4 rounded-lg border cursor-pointer transition-all duration-200
                  ${selectedStudyId === study.id
                    ? 'border-blue-500 bg-blue-50 shadow-md'
                    : 'border-gray-200 hover:border-gray-300 hover:shadow-sm'
                  }
                `}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <div className={`w-1 h-6 rounded-full ${getStatusColor(study.status)}`}></div>
                      <span className="font-medium text-sm text-gray-900">
                        {study.patientName}
                      </span>
                    </div>
                    <div className="text-xs text-gray-600 ml-3">
                      {study.patientSex}, {study.patientAge}y • {study.id}
                    </div>
                  </div>
                  {getStatusIcon(study.status)}
                </div>

                <div className="ml-3 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-gray-700">
                      {study.modality}
                    </span>
                    <Badge 
                      variant={study.priority === 'Urgent' ? 'destructive' : 'secondary'} 
                      className="text-xs"
                    >
                      {study.priority}
                    </Badge>
                  </div>
                  
                  <div className="flex items-center text-xs text-gray-500">
                    <Clock size={12} className="mr-1" />
                    {formatDate(study.studyDate)}
                  </div>

                  {study.assignedTo && (
                    <div className="text-xs text-blue-600">
                      Assigned to: {study.assignedTo}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200">
        <Button
          variant="outline"
          size="sm"
          onClick={loadStudies}
          disabled={isLoading}
          className="w-full"
        >
          <RefreshCw size={16} className={`mr-2 ${isLoading ? 'animate-spin' : ''}`} />
          Refresh
        </Button>
      </div>
    </div>
  );
};

export default SmartWorklist;