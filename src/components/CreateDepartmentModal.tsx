import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import StepIndicator from './StepIndicator';
import NameDescriptionStep from './steps/NameDescriptionStep';
import AddRolesStep from './steps/AddRolesStep';
import ConfirmationStep from './steps/ConfirmationStep';
import { Department, Role } from '../types';

interface CreateDepartmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onComplete: (department: Department) => void;
}

const steps = [
  { title: 'Name & Description' },
  { title: 'Add Roles' },
  { title: 'Confirmation' },
];

const CreateDepartmentModal: React.FC<CreateDepartmentModalProps> = ({
  isOpen,
  onClose,
  onComplete,
}) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [department, setDepartment] = useState<Department>({
    name: '',
    description: '',
    roles: [],
  });
  const [availableRoles, setAvailableRoles] = useState<Role[]>([]);
  const [rolesLoading, setRolesLoading] = useState(true);
  const [rolesError, setRolesError] = useState<string | null>(null);

  useEffect(() => {
    const fetchRoles = async () => {
      try {
        setRolesLoading(true);
        const response = await fetch('http://localhost:3001/roles');
        if (!response.ok) {
          throw new Error('Failed to fetch roles');
        }
        const data = await response.json();
        setAvailableRoles(data);
        setRolesError(null);
      } catch (err) {
        setRolesError(err instanceof Error ? err.message : 'An error occurred');
        console.error('Error fetching roles:', err);
      } finally {
        setRolesLoading(false);
      }
    };

    fetchRoles();
  }, []);

  const updateDepartment = (updates: Partial<Department>) => {
    setDepartment(prev => ({ ...prev, ...updates }));
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleAddRole = (role: Role) => {
    setDepartment(prev => ({
      ...prev,
      roles: [...prev.roles, role],
    }));
  };

  const handleRemoveRole = (roleId: string) => {
    setDepartment(prev => ({
      ...prev,
      roles: prev.roles.filter(role => role.id !== roleId),
    }));
  };

  const handleFinish = () => {
    onComplete(department);
    handleClose();
  };

  const handleClose = () => {
    setCurrentStep(0);
    setDepartment({ name: '', description: '', roles: [] });
    onClose();
  };

  if (!isOpen) return null;

  const renderStep = () => {
    if (rolesLoading) {
      return (
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading roles...</p>
          </div>
        </div>
      );
    }

    if (rolesError) {
      return (
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <div className="text-red-500 text-lg mb-2">Error</div>
            <p className="text-gray-600 mb-4">{rolesError}</p>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 text-sm"
            >
              Try Again
            </button>
          </div>
        </div>
      );
    }

    const stepProps = {
      onNext: handleNext,
      onBack: handleBack,
      department,
      updateDepartment,
      availableRoles: availableRoles,
      onAddRole: handleAddRole,
      onRemoveRole: handleRemoveRole,
    };

    switch (currentStep) {
      case 0:
        return <NameDescriptionStep {...stepProps} />;
      case 1:
        return <AddRolesStep {...stepProps} />;
      case 2:
        return <ConfirmationStep {...stepProps} onFinish={handleFinish} />;
      default:
        return <NameDescriptionStep {...stepProps} />;
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-6xl max-h-[95vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex-shrink-0 p-4 md:p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h1 className="text-xl md:text-2xl font-semibold text-gray-900">Create Department</h1>
            <button
              onClick={handleClose}
              className="p-2 text-gray-400 hover:text-gray-600 transition-colors duration-200"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
        
        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6">
          <StepIndicator currentStep={currentStep} steps={steps} />
          {renderStep()}
        </div>
      </div>
    </div>
  );
};

export default CreateDepartmentModal;