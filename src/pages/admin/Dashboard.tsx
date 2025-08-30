import React from "react";
import { Row, Col, Card, Statistic, Space, Table, Tag } from "antd";
import {
  TeamOutlined,
  BankOutlined,
  CalendarOutlined,
  DollarCircleOutlined,
  UserAddOutlined,
  RiseOutlined,
} from "@ant-design/icons";
import { PageHeader } from "../../components/common/PageHeader";

export const AdminDashboard: React.FC = () => {
  const recentEmployees = [
    {
      key: "1",
      name: "John Doe",
      position: "Software Engineer",
      department: "IT",
      hireDate: "2024-01-15",
      status: "active",
    },
    {
      key: "2",
      name: "Jane Smith",
      position: "HR Manager",
      department: "Human Resources",
      hireDate: "2024-01-10",
      status: "active",
    },
  ];

  const columns = [
    {
      title: "Employee",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Position",
      dataIndex: "position",
      key: "position",
    },
    {
      title: "Department",
      dataIndex: "department",
      key: "department",
    },
    {
      title: "Hire Date",
      dataIndex: "hireDate",
      key: "hireDate",
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status: string) => (
        <Tag color={status === "active" ? "green" : "orange"}>
          {status.toUpperCase()}
        </Tag>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="Admin Dashboard"
        subTitle="Overview of your HRM system"
      />

      <Row gutter={[24, 24]}>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Total Employees"
              value={142}
              prefix={<TeamOutlined className="text-blue-600" />}
              valueStyle={{ color: "#1890ff" }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Departments"
              value={8}
              prefix={<BankOutlined className="text-green-600" />}
              valueStyle={{ color: "#52c41a" }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Pending Leaves"
              value={12}
              prefix={<CalendarOutlined className="text-orange-600" />}
              valueStyle={{ color: "#fa8c16" }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Monthly Payroll"
              value={350000000}
              prefix={<DollarCircleOutlined className="text-purple-600" />}
              valueStyle={{ color: "#722ed1" }}
              formatter={(value) => `₫${value?.toLocaleString()}`}
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={[24, 24]} className="mt-6">
        <Col xs={24} lg={16}>
          <Card title="Recent Employees" className="h-full">
            <Table
              columns={columns}
              dataSource={recentEmployees}
              pagination={false}
              size="small"
            />
          </Card>
        </Col>
        <Col xs={24} lg={8}>
          <Space direction="vertical" size="large" className="w-full">
            <Card>
              <Statistic
                title="Active Recruitments"
                value={5}
                prefix={<UserAddOutlined />}
                suffix="positions"
              />
            </Card>
            <Card>
              <Statistic
                title="Performance Reviews"
                value={28}
                prefix={<RiseOutlined />}
                suffix="pending"
              />
            </Card>
          </Space>
        </Col>
      </Row>
    </div>
  );
};
