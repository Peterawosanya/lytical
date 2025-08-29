import { Role, DepartmentTableData } from '../types';

export const mockRoles: Role[] = [
  { id: '1', name: 'Finance Manager', department: 'Accounting' },
  { id: '2', name: 'Accountant', department: 'Accounting' },
  { id: '3', name: 'Engineering Manager', department: 'Engineering' },
  { id: '4', name: 'Software Engineer', department: 'Engineering' },
  { id: '5', name: 'QA Engineer', department: 'Engineering' },
  { id: '6', name: 'DevOps Engineer', department: 'Engineering' },
  { id: '7', name: 'Billing Specialist', department: 'Accounting' },
  { id: '8', name: 'Product Manager', department: 'Product' },
  { id: '9', name: 'Product Designer', department: 'Product' },
  { id: '10', name: 'UX Researcher', department: 'Product' },
  { id: '11', name: 'Marketing Manager', department: 'Marketing' },
  { id: '12', name: 'Content Writer', department: 'Marketing' },
  { id: '13', name: 'Sales Manager', department: 'Sales' },
  { id: '14', name: 'Sales Representative', department: 'Sales' },
  { id: '15', name: 'Customer Success Manager', department: 'Customer Success' },
  { id: '16', name: 'Support Specialist', department: 'Customer Success' },
  { id: '17', name: 'HR Manager', department: 'Human Resources' },
  { id: '18', name: 'Recruiter', department: 'Human Resources' },
  { id: '19', name: 'Legal Counsel', department: 'Legal' },
  { id: '20', name: 'Compliance Officer', department: 'Legal' },
];

export const mockDepartments: DepartmentTableData[] = [
  {
    id: '1',
    name: 'Product',
    description: 'Product department is responsible for defining the vision, strategy, and roadmap of the company\'s digital products. The team collaborates closely with engineering, design, and customer-facing departments to ensure product-market fit and long-term value.',
    roles: 3,
    members: 8
  },
  {
    id: '2',
    name: 'Accounting',
    description: 'Handles financial records, invoicing, budgeting, and compliance to ensure the company\'s financial health and regulatory adherence.',
    roles: 6,
    members: 24
  },
  {
    id: '3',
    name: 'Engineering',
    description: 'Builds and maintains software products, ensuring performance, scalability, and technical excellence across all digital platforms.',
    roles: 2,
    members: 4
  },
  {
    id: '4',
    name: 'Marketing',
    description: 'Drives brand awareness, customer engagement, and lead generation through strategic campaigns and market analysis.',
    roles: 8,
    members: 4
  },
  {
    id: '5',
    name: 'Support',
    description: 'Provides timely assistance to customers and internal teams, resolving issues and ensuring a positive user experience.',
    roles: 5,
    members: 12
  }
];