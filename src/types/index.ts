export interface Role {
  id: string;
  name: string;
  department: string;
  isSelected?: boolean;
}

export interface Department {
  id?: string;
  name: string;
  description: string;
  roles: Role[];
  members?: number;
}

export interface StepProps {
  onNext: () => void;
  onBack: () => void;
  department: Department;
  updateDepartment: (updates: Partial<Department>) => void;
  availableRoles: Role[];
  onAddRole: (role: Role) => void;
  onRemoveRole: (roleId: string) => void;
}

export interface DepartmentTableData {
  id: string;
  name: string;
  description: string;
  roles: number;
  members: number;
}