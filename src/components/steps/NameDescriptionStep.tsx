import React from 'react';
import { StepProps } from '../../types';

const NameDescriptionStep: React.FC<StepProps> = ({
  onNext,
  onBack,
  department,
  updateDepartment,
}) => {
  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    updateDepartment({ name: e.target.value });
  };

  const handleDescriptionChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    updateDepartment({ description: e.target.value });
  };

  const isValid = department.name.trim().length > 0;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg md:text-xl font-semibold text-gray-900 mb-6">Name & Description</h2>
        
        <div className="space-y-6">
          <div>
            <label htmlFor="department-name" className="block text-sm font-medium text-gray-700 mb-2">
              Department Name
            </label>
            <input
              type="text"
              id="department-name"
              value={department.name}
              onChange={handleNameChange}
              placeholder="e.g., Product, Engineering, Marketing"
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 text-sm md:text-base"
            />
          </div>

          <div>
            <label htmlFor="department-info" className="block text-sm font-medium text-gray-700 mb-2">
              Department Info
            </label>
            <textarea
              id="department-info"
              value={department.description}
              onChange={handleDescriptionChange}
              placeholder="Brief description about the department (max 500 characters)"
              rows={6}
              maxLength={500}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 resize-none text-sm md:text-base"
            />
            <div className="mt-2 text-xs md:text-sm text-gray-500 text-right">
              {department.description.length}/500
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row justify-between gap-3 pt-6">
        <button
          onClick={onBack}
          className="px-4 md:px-6 py-2 text-gray-700 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors duration-200 text-sm md:text-base order-2 sm:order-1"
        >
          BACK
        </button>
        <button
          onClick={onNext}
          disabled={!isValid}
          className={`px-4 md:px-6 py-2 rounded-md font-medium transition-all duration-200 text-sm md:text-base order-1 sm:order-2 ${
            isValid
              ? 'bg-blue-500 text-white hover:bg-blue-600'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          NEXT
        </button>
      </div>
    </div>
  );
};

export default NameDescriptionStep;