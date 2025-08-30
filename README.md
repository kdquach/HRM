# HRM System Frontend

A comprehensive Human Resource Management System built with React, TypeScript, and Ant Design.

## Features

### Admin Dashboard
- **Employee Management**: Complete CRUD operations for employee records
- **Department Management**: Organize and manage departments
- **Payroll Management**: Handle salary calculations and payments
- **Recruitment**: Manage job postings and candidate applications
- **Leave Management**: Process and approve leave requests
- **Performance Reviews**: Track and evaluate employee performance
- **Reports & Analytics**: Comprehensive reporting dashboard

### Employee Portal
- **Personal Dashboard**: Overview of personal metrics and quick actions
- **Attendance Tracking**: Clock in/out and view attendance history
- **Leave Requests**: Submit and track leave applications
- **Profile Management**: Update personal information
- **Payslip Access**: View salary and payment history
- **Goal Tracking**: Manage personal objectives and performance

## Technology Stack

- **Frontend**: React 18+ with TypeScript
- **UI Library**: Ant Design (antd)
- **State Management**: Redux Toolkit
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Styling**: Tailwind CSS + Ant Design
- **Build Tool**: Vite

## Project Structure

```
src/
├── api/                 # API service layer
│   ├── client.ts       # Axios configuration
│   ├── auth.ts         # Authentication APIs
│   ├── employees.ts    # Employee APIs
│   └── departments.ts  # Department APIs
├── components/         # Reusable components
│   └── common/         # Common UI components
├── features/           # Feature-based modules
│   ├── employees/      # Employee management
│   ├── departments/    # Department management
│   ├── payroll/        # Payroll management
│   ├── leave/          # Leave management
│   ├── recruitment/    # Recruitment management
│   └── performance/    # Performance management
├── hooks/              # Custom React hooks
├── layouts/            # Layout components
├── pages/              # Page components
├── routes/             # Routing configuration
├── store/              # Redux store and slices
├── types/              # TypeScript type definitions
└── utils/              # Utility functions and constants
```

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Set up JSON Server (optional for mock API):
   ```bash
   npx json-server --watch db.json --port 3000
   ```

## Demo Accounts

- **Admin**: username: `admin`, password: `admin123`
- **Employee**: username: `user`, password: `user123`

## Key Features

### Authentication & Authorization
- Role-based access control (Admin/Employee)
- Protected routes based on user roles
- Persistent authentication state

### Responsive Design
- Mobile-first approach
- Adaptive layouts for all screen sizes
- Collapsible sidebar navigation

### Data Management
- Complete CRUD operations
- Advanced search and filtering
- Pagination and sorting
- Real-time data updates

### User Experience
- Intuitive navigation and layout
- Loading states and error handling
- Success/error notifications
- Form validation and feedback

## Customization

The system is designed to be easily extensible:

1. **Add new modules**: Create new feature folders following the existing pattern
2. **Customize themes**: Modify the Ant Design theme in `App.tsx`
3. **Add new roles**: Extend the role system in types and routing
4. **Integrate APIs**: Replace mock data with real API endpoints

## Backend Integration

This frontend is designed to work with a RESTful API. The API service layer (`src/api/`) provides:

- Consistent error handling
- Request/response interceptors
- Automatic token management
- Type-safe API calls

Expected API endpoints:
- `POST /auth/login` - User authentication
- `GET /employees` - Fetch employees
- `POST /employees` - Create employee
- `PUT /employees/:id` - Update employee
- `DELETE /employees/:id` - Delete employee
- Similar patterns for other entities

## Development Notes

- All forms include comprehensive validation
- Tables support search, pagination, and sorting
- Mobile-responsive design with collapsible menus
- Loading states and error handling throughout
- Consistent styling with Ant Design components
- TypeScript for type safety and better development experience