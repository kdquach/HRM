export const API_BASE_URL = "http://localhost:3000";

export const EMPLOYEE_STATUS = {
  ACTIVE: "active",
  INACTIVE: "inactive",
  TERMINATED: "terminated",
} as const;

export const LEAVE_STATUS = {
  PENDING: "pending",
  APPROVED: "approved",
  REJECTED: "rejected",
} as const;

export const LEAVE_TYPES = [
  "Annual Leave",
  "Sick Leave",
  "Maternity Leave",
  "Paternity Leave",
  "Emergency Leave",
  "Unpaid Leave",
];

export const JOB_TYPES = {
  FULL_TIME: "full-time",
  PART_TIME: "part-time",
  CONTRACT: "contract",
} as const;

export const CANDIDATE_STATUS = {
  APPLIED: "applied",
  SCREENING: "screening",
  INTERVIEW: "interview",
  OFFER: "offer",
  HIRED: "hired",
  REJECTED: "rejected",
} as const;

export const PAYROLL_STATUS = {
  DRAFT: "draft",
  PROCESSED: "processed",
  PAID: "paid",
} as const;

export const PERFORMANCE_STATUS = {
  DRAFT: "draft",
  COMPLETED: "completed",
} as const;

export const MENU_ITEMS = {
  ADMIN: [
    {
      key: "dashboard",
      label: "Dashboard",
      icon: "DashboardOutlined",
      path: "/admin/dashboard",
    },
    {
      key: "employees",
      label: "Employees",
      icon: "TeamOutlined",
      path: "/admin/employees",
    },
    {
      key: "departments",
      label: "Departments",
      icon: "BankOutlined",
      path: "/admin/departments",
    },
    {
      key: "payroll",
      label: "Payroll",
      icon: "DollarOutlined",
      path: "/admin/payroll",
    },
    {
      key: "recruitment",
      label: "Recruitment",
      icon: "UserAddOutlined",
      path: "/admin/recruitment",
    },
    {
      key: "leave",
      label: "Leave Management",
      icon: "CalendarOutlined",
      path: "/admin/leave",
    },
    {
      key: "performance",
      label: "Performance",
      icon: "TrophyOutlined",
      path: "/admin/performance",
    },
    {
      key: "reports",
      label: "Reports",
      icon: "BarChartOutlined",
      path: "/admin/reports",
    },
  ],
  USER: [
    {
      key: "dashboard",
      label: "Dashboard",
      icon: "DashboardOutlined",
      path: "/user/dashboard",
    },
    {
      key: "profile",
      label: "My Profile",
      icon: "UserOutlined",
      path: "/user/profile",
    },
    {
      key: "attendance",
      label: "Attendance",
      icon: "ClockCircleOutlined",
      path: "/user/attendance",
    },
    {
      key: "leave-requests",
      label: "Leave Requests",
      icon: "CalendarOutlined",
      path: "/user/leave-requests",
    },
    {
      key: "payslips",
      label: "My Payslips",
      icon: "FileTextOutlined",
      path: "/user/payslips",
    },
    {
      key: "goals",
      label: "Goals & Performance",
      icon: "TrophyOutlined",
      path: "/user/goals",
    },
  ],
};
