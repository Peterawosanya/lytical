# Department Creation Wizard

A React.js application that recreates a Figma design for a multi-step department creation process. This application demonstrates clean component architecture, responsive design, and simulated API interactions.

## Features

### Core Functionality
- **Multi-step wizard interface** with progress indicator
- **Department name and description** input with validation and character limits
- **Role selection system** with search and filter capabilities
- **Confirmation step** displaying all entered information
- **Department management dashboard** with searchable table view
- **Modal overlay** with proper accessibility and navigation
- **Fully responsive design** optimized for mobile and desktop

### Technical Implementation
- **Clean, maintainable code** with proper TypeScript typing
- **Reusable components** following single responsibility principle
- **State management** using React hooks
- **Responsive design** that works seamlessly on all screen sizes
- **Mock data simulation** for realistic role and department management
- **Production-ready styling** with Tailwind CSS

## Project Structure

```
src/
├── components/
│   ├── CreateDepartmentModal.tsx    # Main modal component
│   ├── StepIndicator.tsx           # Progress indicator component
│   ├── DepartmentManagement.tsx    # Department dashboard page
│   └── steps/
│       ├── NameDescriptionStep.tsx  # Step 1: Name & description form
│       ├── AddRolesStep.tsx        # Step 2: Role selection interface
│       └── ConfirmationStep.tsx    # Step 3: Final confirmation
├── data/
│   └── mockData.ts                 # Mock role and department data
├── types/
│   └── index.ts                    # TypeScript type definitions
└── App.tsx                         # Main application component
```

## Design Specifications

The application faithfully recreates the provided Figma design with:

### Step 1 - Name & Description
- Form inputs for department name and description
- Character limit validation (500 characters for description)
- Real-time character counter
- Form validation with disabled state management

### Step 2 - Add Roles
- Split-panel interface for available and selected roles
- Search functionality across role names
- Department filter dropdown
- Table-style layout with proper headers and sorting indicators
- Add/remove role functionality with smooth transitions
- Empty state illustration when no roles are selected

### Step 3 - Confirmation
- Summary view of all entered information
- Clean layout displaying department details and selected roles
- Final action buttons for completion

### Department Management Dashboard
- Comprehensive table view of all departments
- Search and filter functionality
- Responsive design with mobile card layout
- Action buttons for department management
- Back navigation to return to main interface

### Visual Design
- Matches exact spacing, colors, typography, and layout from Figma
- Blue primary color scheme (#3B82F6)
- Proper step indicator with completion states
- Hover states and micro-interactions
- Mobile-first responsive design
- Professional typography hierarchy

## Mobile Responsiveness

The application is fully optimized for mobile devices:

- **Responsive modal sizing** that adapts to screen size
- **Touch-friendly buttons** with appropriate sizing
- **Optimized layouts** that stack vertically on smaller screens
- **Readable typography** with appropriate font sizes for mobile
- **Accessible navigation** with proper spacing and touch targets
- **Mobile card layouts** for complex table data
- **Horizontal scrolling** for step indicators on narrow screens

## Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to the provided localhost URL

## Usage

### Creating a Department
1. Click the "Create Department" button to open the modal
2. **Step 1**: Enter department name and description (name is required)
3. **Step 2**: Search and add roles from the available list using filters
4. **Step 3**: Review your selections and confirm
5. Click "FINISH" to complete the process

### Department Management
- After creating departments, access the management dashboard
- Search through existing departments
- View department details including role count and member count
- Use the "MANAGE" buttons for individual department actions
- Navigate back to the main interface using the "BACK" button

## Component Architecture

### CreateDepartmentModal
The main modal component that manages the overall wizard state and coordinates between steps. Handles step navigation, data persistence, and modal lifecycle.

### StepIndicator
A reusable progress indicator that shows current step and completion status with visual feedback. Fully responsive with horizontal scrolling on mobile.

### Step Components
Each step is a separate component with its own logic:
- **NameDescriptionStep**: Handles form validation and input management
- **AddRolesStep**: Manages role selection with search and filtering capabilities
- **ConfirmationStep**: Displays final summary and completion actions

### DepartmentManagement
A comprehensive dashboard for viewing and managing created departments with search, filter, and responsive table/card layouts.

## Data Management

The application uses mock data to simulate real-world API interactions:
- 20+ predefined roles across different departments
- 5 sample departments with realistic data
- Simulated search and filter functionality
- State management for role selection and department creation
- Persistent department storage during session

## Styling and Design

- **Tailwind CSS** for utility-first styling approach
- **Lucide React** for consistent iconography
- **Mobile-first responsive design** with breakpoint optimization
- **Accessibility features** including proper focus management and keyboard navigation
- **Smooth animations** and transitions for enhanced user experience
- **Professional color palette** matching the Figma design specifications

## Browser Support

This application supports all modern browsers including:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Development

### Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build optimized production bundle
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint for code quality

### Code Quality

The project maintains high code quality through:
- **TypeScript** for comprehensive type safety
- **ESLint** for consistent code formatting and best practices
- **Component-based architecture** with clear separation of concerns
- **Responsive design patterns** following mobile-first principles
- **Comprehensive documentation** and inline comments
- **Modular file structure** for easy maintenance and scaling

## Performance Optimizations

- **Efficient re-rendering** with proper React hooks usage
- **Optimized bundle size** with tree-shaking and code splitting
- **Smooth animations** using CSS transitions
- **Lazy loading** for improved initial load times
- **Responsive images** and optimized asset delivery

## Accessibility Features

- **Keyboard navigation** support throughout the application
- **Screen reader compatibility** with proper ARIA labels
- **Focus management** for modal interactions
- **Color contrast compliance** meeting WCAG guidelines
- **Touch-friendly interfaces** for mobile accessibility

## Future Enhancements

Potential improvements for production deployment:
- **Real API integration** with backend services
- **Advanced form validation** with error handling
- **Drag-and-drop role organization** for enhanced UX
- **Bulk operations** for efficient department management
- **Department templates** and preset configurations
- **User permission management** and role-based access
- **Audit trail** and change history tracking
- **Export functionality** for department data
- **Advanced search** with multiple criteria
- **Pagination** for large datasets

---

Built with React.js, TypeScript, and Tailwind CSS following modern web development best practices and faithful recreation of the provided Figma design specifications.