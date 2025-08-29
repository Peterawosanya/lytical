import React, { useState } from 'react';
import CreateDepartmentModal from './components/CreateDepartmentModal';
import DepartmentManagement from './components/DepartmentManagement';
import { Department } from './types';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showManagement, setShowManagement] = useState(false);
  const [createdDepartments, setCreatedDepartments] = useState<Department[]>([]);

  const handleDepartmentComplete = (department: Department) => {
    setCreatedDepartments(prev => [...prev, { ...department, id: Date.now().toString() }]);
    setShowManagement(true);
  };

  const handleBackToHome = () => {
    setShowManagement(false);
  };

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  if (showManagement) {
    return (
      <DepartmentManagement
        onBack={handleBackToHome}
        onAddDepartment={handleOpenModal}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="container mx-auto px-4 py-8 md:py-16">
        <div className="text-center max-w-2xl mx-auto">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 md:mb-8">
            Department Management System
          </h1>
          
          <button
            onClick={handleOpenModal}
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 transition-colors duration-200 text-sm md:text-base"
          >
            Create Department
          </button>
          
          <div className="mt-8 md:mt-12 text-gray-600 space-y-2">
            <p className="text-sm md:text-base">Click the button above to start the department creation process.</p>
            <p className="text-xs md:text-sm">
              Once a department is created, you can view and manage it in the department management section.
            </p>
          </div>

          {createdDepartments.length > 0 && (
            <div className="mt-8">
              <button
                onClick={() => setShowManagement(true)}
                className="px-4 py-2 text-blue-600 border border-blue-200 rounded-md hover:bg-blue-50 transition-colors duration-200 text-sm md:text-base"
              >
                View Department Management
              </button>
            </div>
          )}
        </div>
      </div>

      <CreateDepartmentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onComplete={handleDepartmentComplete}
      />
    </div>
  );
}

export default App;