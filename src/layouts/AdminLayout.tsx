import React from 'react';
import { Layout, Menu, Avatar, Dropdown, Button, Space } from 'antd';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  UserOutlined,
  LogoutOutlined,
  SettingOutlined,
  DashboardOutlined,
  TeamOutlined,
  BankOutlined,
  DollarOutlined,
  UserAddOutlined,
  CalendarOutlined,
  TrophyOutlined,
  BarChartOutlined,
} from '@ant-design/icons';
import { RootState } from '../store';
import { toggleSidebar } from '../store/slices/uiSlice';
import { useAuth } from '../hooks/useAuth';

const { Header, Sider, Content } = Layout;

const iconMap: Record<string, React.ReactNode> = {
  DashboardOutlined: <DashboardOutlined />,
  TeamOutlined: <TeamOutlined />,
  BankOutlined: <BankOutlined />,
  DollarOutlined: <DollarOutlined />,
  UserAddOutlined: <UserAddOutlined />,
  CalendarOutlined: <CalendarOutlined />,
  TrophyOutlined: <TrophyOutlined />,
  BarChartOutlined: <BarChartOutlined />,
};

export const AdminLayout: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const { user, logout } = useAuth();
  const { sidebarCollapsed } = useSelector((state: RootState) => state.ui);

  const menuItems = [
    {
      key: '/admin/dashboard',
      icon: <DashboardOutlined />,
      label: 'Dashboard',
    },
    {
      key: '/admin/employees',
      icon: <TeamOutlined />,
      label: 'Employees',
    },
    {
      key: '/admin/departments',
      icon: <BankOutlined />,
      label: 'Departments',
    },
    {
      key: '/admin/payroll',
      icon: <DollarOutlined />,
      label: 'Payroll',
    },
    {
      key: '/admin/recruitment',
      icon: <UserAddOutlined />,
      label: 'Recruitment',
    },
    {
      key: '/admin/leave',
      icon: <CalendarOutlined />,
      label: 'Leave Management',
    },
    {
      key: '/admin/performance',
      icon: <TrophyOutlined />,
      label: 'Performance',
    },
    {
      key: '/admin/reports',
      icon: <BarChartOutlined />,
      label: 'Reports',
    },
  ];

  const userMenuItems = [
    {
      key: 'profile',
      icon: <UserOutlined />,
      label: 'Profile',
      onClick: () => navigate('/admin/profile'),
    },
    {
      key: 'settings',
      icon: <SettingOutlined />,
      label: 'Settings',
      onClick: () => navigate('/admin/settings'),
    },
    {
      type: 'divider' as const,
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: 'Logout',
      onClick: logout,
    },
  ];

  return (
    <Layout className="min-h-screen">
      <Sider 
        trigger={null} 
        collapsible 
        collapsed={sidebarCollapsed}
        className="bg-white shadow-md"
        width={250}
      >
        <div className="h-16 flex items-center justify-center border-b border-gray-200">
          <h2 className={`font-bold text-blue-600 ${sidebarCollapsed ? 'text-lg' : 'text-xl'}`}>
            {sidebarCollapsed ? 'HRM' : 'HRM System'}
          </h2>
        </div>
        <Menu
          mode="inline"
          selectedKeys={[location.pathname]}
          items={menuItems}
          onClick={({ key }) => navigate(key)}
          className="border-r-0"
        />
      </Sider>
      
      <Layout>
        <Header className="bg-white px-4 shadow-sm border-b border-gray-200 flex justify-between items-center">
          <Button
            type="text"
            icon={sidebarCollapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => dispatch(toggleSidebar())}
            className="text-lg"
          />
          
          <Space>
            <span className="text-gray-700">Welcome back, {user?.fullName}</span>
            <Dropdown menu={{ items: userMenuItems }} placement="bottomRight">
              <Button type="text" className="flex items-center">
                <Avatar src={user?.avatar} icon={<UserOutlined />} />
              </Button>
            </Dropdown>
          </Space>
        </Header>
        
        <Content className="m-6 p-0 bg-gray-50 min-h-[calc(100vh-112px)]">
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
};