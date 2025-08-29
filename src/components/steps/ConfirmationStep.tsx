import React from 'react';
import { StepProps } from '../../types';

interface ConfirmationStepProps extends StepProps {
  onFinish: () => void;
}

const ConfirmationStep: React.FC<ConfirmationStepProps> = ({
  onBack,
  onFinish,
  department,
}) => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg md:text-xl font-semibold text-gray-900 mb-6">Confirmation</h2>
        
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">
                Department Name
              </label>
              <div className="text-sm md:text-base font-medium text-gray-900">
                {department.name}
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-2">
              Department Info
            </label>
            <div className="text-xs md:text-sm text-gray-700 leading-relaxed bg-gray-50 p-3 md:p-4 rounded-lg">
              {department.description}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-2">
              Team Roles
            </label>
            <div className="space-y-2">
              {department.roles.map((role) => (
                <div key={role.id} className="text-xs md:text-sm text-gray-700 py-1">
                  {role.name}
                </div>
              ))}
              {department.roles.length === 0 && (
                <div className="text-xs md:text-sm text-gray-500 italic">
                  No roles selected
                </div>
              )}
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
          onClick={onFinish}
          className="px-4 md:px-6 py-2 bg-blue-500 text-white rounded-md font-medium hover:bg-blue-600 transition-colors duration-200 text-sm md:text-base order-1 sm:order-2"
        >
          FINISH
        </button>
      </div>
    </div>
  );
};

export default ConfirmationStep;