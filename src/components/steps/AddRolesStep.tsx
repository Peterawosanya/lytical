import React, { useState, useMemo } from 'react';
import { Search, FileText, ChevronDown } from 'lucide-react';
import { StepProps, Role } from '../../types';

const AddRolesStep: React.FC<StepProps> = ({
  onNext,
  onBack,
  department,
  availableRoles,
  onAddRole,
  onRemoveRole,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDepartment, setFilterDepartment] = useState('');

  const departments = useMemo(() => {
    const depts = [...new Set(availableRoles.map(role => role.department))];
    return depts.sort();
  }, [availableRoles]);

  const filteredAvailableRoles = useMemo(() => {
    return availableRoles.filter(role => {
      const matchesSearch = role.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesDepartment = !filterDepartment || role.department === filterDepartment;
      const notSelected = !department.roles.some(selectedRole => selectedRole.id === role.id);
      return matchesSearch && matchesDepartment && notSelected;
    });
  }, [availableRoles, searchTerm, filterDepartment, department.roles]);

  const handleResetFilters = () => {
    setSearchTerm('');
    setFilterDepartment('');
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg md:text-xl font-semibold text-gray-900 mb-6">Add Roles</h2>
        
        {/* Search and Filter Controls */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 text-sm md:text-base"
            />
          </div>
          
          <div className="relative">
            <select
              value={filterDepartment}
              onChange={(e) => setFilterDepartment(e.target.value)}
              className="appearance-none px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white min-w-[120px] text-sm md:text-base pr-8"
            >
              <option value="">Filter</option>
              {departments.map(dept => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none" />
          </div>
          
          <button
            onClick={handleResetFilters}
            className="px-4 py-2 text-xs md:text-sm text-gray-600 hover:text-gray-800 transition-colors duration-200 whitespace-nowrap"
          >
            RESET FILTERS
          </button>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 md:gap-8">
          {/* Available Roles */}
          <div>
            <h3 className="text-sm md:text-base font-medium text-gray-900 mb-2">
              Available
            </h3>
            <p className="text-xs md:text-sm text-gray-600 mb-4">
              {filteredAvailableRoles.length} Role(s)
            </p>
            
            {/* Table Headers */}
            <div className="bg-gray-50 border border-gray-200 rounded-t-md">
              <div className="grid grid-cols-12 gap-2 px-3 md:px-4 py-2 text-xs font-medium text-gray-500 uppercase tracking-wider">
                <div className="col-span-4">
                  <div className="flex items-center gap-1">
                    Role
                    <ChevronDown className="w-3 h-3" />
                  </div>
                </div>
                <div className="col-span-5">
                  <div className="flex items-center gap-1">
                    On Department(s)
                    <ChevronDown className="w-3 h-3" />
                  </div>
                </div>
                <div className="col-span-3"></div>
              </div>
            </div>
            
            {/* Available Roles List */}
            <div className="border-l border-r border-b border-gray-200 rounded-b-md bg-white max-h-80 overflow-y-auto">
              {filteredAvailableRoles.map((role) => (
                <div key={role.id} className="grid grid-cols-12 gap-2 px-3 md:px-4 py-3 border-b border-gray-100 last:border-b-0 hover:bg-gray-50 transition-colors duration-150">
                  <div className="col-span-4">
                    <div className="text-xs md:text-sm font-medium text-gray-900 truncate">{role.name}</div>
                  </div>
                  <div className="col-span-5">
                    <div className="text-xs md:text-sm text-gray-600 truncate">{role.department}</div>
                  </div>
                  <div className="col-span-3 flex justify-end">
                    <button
                      onClick={() => onAddRole(role)}
                      className="px-2 md:px-3 py-1 bg-blue-500 text-white text-xs rounded hover:bg-blue-600 transition-colors duration-200"
                    >
                      ADD
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Selected Roles */}
          <div>
            <h3 className="text-sm md:text-base font-medium text-gray-900 mb-2">
              In {department.name || 'Product'} Department
            </h3>
            <p className="text-xs md:text-sm text-gray-600 mb-4">
              {department.roles.length} Role(s)
            </p>
            
            {department.roles.length === 0 ? (
              <div className="border border-gray-200 rounded-md bg-white p-8 md:p-12">
                <div className="flex flex-col items-center justify-center text-center">
                  <FileText className="w-12 h-12 md:w-16 md:h-16 text-gray-300 mb-4" />
                  <p className="text-gray-500 text-xs md:text-sm">
                    You currently don't have any roles in the Department.
                  </p>
                </div>
              </div>
            ) : (
              <>
                {/* Table Headers */}
                <div className="bg-gray-50 border border-gray-200 rounded-t-md">
                  <div className="grid grid-cols-12 gap-2 px-3 md:px-4 py-2 text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <div className="col-span-4">
                      <div className="flex items-center gap-1">
                        Name
                        <ChevronDown className="w-3 h-3" />
                      </div>
                    </div>
                    <div className="col-span-5">
                      <div className="flex items-center gap-1">
                        On Department(s)
                        <ChevronDown className="w-3 h-3" />
                      </div>
                    </div>
                    <div className="col-span-3"></div>
                  </div>
                </div>
                
                {/* Selected Roles List */}
                <div className="border-l border-r border-b border-gray-200 rounded-b-md bg-white max-h-80 overflow-y-auto">
                  {department.roles.map((role) => (
                    <div key={role.id} className="grid grid-cols-12 gap-2 px-3 md:px-4 py-3 border-b border-gray-100 last:border-b-0">
                      <div className="col-span-4">
                        <div className="text-xs md:text-sm font-medium text-gray-900 truncate">{role.name}</div>
                      </div>
                      <div className="col-span-5">
                        <div className="text-xs md:text-sm text-gray-600">-</div>
                      </div>
                      <div className="col-span-3 flex justify-end">
                        <button
                          onClick={() => onRemoveRole(role.id)}
                          className="p-1 text-gray-400 hover:text-red-500 transition-colors duration-200"
                        >
                          <svg className="w-3 h-3 md:w-4 md:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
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
          className="px-4 md:px-6 py-2 bg-blue-500 text-white rounded-md font-medium hover:bg-blue-600 transition-colors duration-200 text-sm md:text-base order-1 sm:order-2"
        >
          NEXT
        </button>
      </div>
    </div>
  );
};

export default AddRolesStep;