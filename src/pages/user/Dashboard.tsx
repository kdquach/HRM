/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import { Row, Col, Card, Statistic, Calendar, Space, Button } from "antd";
import {
  ClockCircleOutlined,
  CalendarOutlined,
  DollarCircleOutlined,
  TrophyOutlined,
  CheckCircleOutlined,
  FileTextOutlined,
} from "@ant-design/icons";
import { PageHeader } from "../../components/common/PageHeader";

export const UserDashboard: React.FC = () => {
  const onPanelChange = (value: any, mode: any) => {
    console.log(value.format("YYYY-MM-DD"), mode);
  };

  return (
    <div>
      <PageHeader
        title="My Dashboard"
        subTitle="Welcome to your personal workspace"
      />

      <Row gutter={[24, 24]}>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Hours This Month"
              value={168}
              prefix={<ClockCircleOutlined className="text-blue-600" />}
              suffix="hrs"
              valueStyle={{ color: "#1890ff" }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Leave Balance"
              value={15}
              prefix={<CalendarOutlined className="text-green-600" />}
              suffix="days"
              valueStyle={{ color: "#52c41a" }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="This Month Salary"
              value={15000000}
              prefix={<DollarCircleOutlined className="text-purple-600" />}
              valueStyle={{ color: "#722ed1" }}
              formatter={(value) => `₫${value?.toLocaleString()}`}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Performance Score"
              value={88}
              prefix={<TrophyOutlined className="text-orange-600" />}
              suffix="/100"
              valueStyle={{ color: "#fa8c16" }}
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={[24, 24]} className="mt-6">
        <Col xs={24} lg={16}>
          <Card title="Attendance Calendar">
            <Calendar
              onPanelChange={onPanelChange}
              className="custom-calendar"
            />
          </Card>
        </Col>
        <Col xs={24} lg={8}>
          <Space direction="vertical" size="large" className="w-full">
            <Card title="Quick Actions">
              <Space direction="vertical" className="w-full">
                <Button type="primary" block icon={<CheckCircleOutlined />}>
                  Clock In/Out
                </Button>
                <Button block icon={<CalendarOutlined />}>
                  Request Leave
                </Button>
                <Button block icon={<FileTextOutlined />}>
                  View Payslip
                </Button>
              </Space>
            </Card>
            <Card title="Recent Activities">
              <Space direction="vertical" size="small">
                <div className="text-sm">
                  <span className="text-gray-500">Today 9:00 AM</span>
                  <br />
                  <span>Clocked in</span>
                </div>
                <div className="text-sm">
                  <span className="text-gray-500">Yesterday</span>
                  <br />
                  <span>Leave request approved</span>
                </div>
                <div className="text-sm">
                  <span className="text-gray-500">2 days ago</span>
                  <br />
                  <span>Performance review completed</span>
                </div>
              </Space>
            </Card>
          </Space>
        </Col>
      </Row>
    </div>
  );
};
