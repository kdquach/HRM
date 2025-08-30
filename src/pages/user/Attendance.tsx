import React from 'react';
import { Card, Button, Row, Col, Statistic, Table, Tag } from 'antd';
import { ClockCircleOutlined, LoginOutlined, LogoutOutlined } from '@ant-design/icons';
import { PageHeader } from '../../components/common/PageHeader';

export const UserAttendance: React.FC = () => {
  const attendanceData = [
    {
      key: '1',
      date: '2024-01-15',
      clockIn: '08:30',
      clockOut: '17:30',
      totalHours: '9h 0m',
      status: 'present',
    },
    {
      key: '2',
      date: '2024-01-14',
      clockIn: '08:45',
      clockOut: '17:15',
      totalHours: '8h 30m',
      status: 'present',
    },
    {
      key: '3',
      date: '2024-01-13',
      clockIn: '09:00',
      clockOut: '18:00',
      totalHours: '9h 0m',
      status: 'late',
    },
  ];

  const columns = [
    {
      title: 'Date',
      dataIndex: 'date',
      key: 'date',
    },
    {
      title: 'Clock In',
      dataIndex: 'clockIn',
      key: 'clockIn',
    },
    {
      title: 'Clock Out',
      dataIndex: 'clockOut',
      key: 'clockOut',
    },
    {
      title: 'Total Hours',
      dataIndex: 'totalHours',
      key: 'totalHours',
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag color={status === 'present' ? 'green' : status === 'late' ? 'orange' : 'red'}>
          {status.toUpperCase()}
        </Tag>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="Attendance"
        subTitle="Track your working hours and attendance"
      />

      <Row gutter={[24, 24]}>
        <Col xs={24} lg={8}>
          <Card>
            <div className="text-center">
              <ClockCircleOutlined className="text-4xl text-blue-600 mb-4" />
              <h3 className="text-lg font-semibold mb-4">Current Status</h3>
              <p className="text-green-600 font-medium mb-4">Clocked In at 08:30 AM</p>
              <div className="space-y-2">
                <Button type="primary" icon={<LoginOutlined />} block>
                  Clock In
                </Button>
                <Button type="default" icon={<LogoutOutlined />} block>
                  Clock Out
                </Button>
              </div>
            </div>
          </Card>
        </Col>

        <Col xs={24} lg={16}>
          <Row gutter={[16, 16]}>
            <Col xs={24} sm={8}>
              <Card>
                <Statistic
                  title="Today"
                  value="8h 30m"
                  prefix={<ClockCircleOutlined />}
                />
              </Card>
            </Col>
            <Col xs={24} sm={8}>
              <Card>
                <Statistic
                  title="This Week"
                  value="42h 15m"
                  prefix={<ClockCircleOutlined />}
                />
              </Card>
            </Col>
            <Col xs={24} sm={8}>
              <Card>
                <Statistic
                  title="This Month"
                  value="168h 45m"
                  prefix={<ClockCircleOutlined />}
                />
              </Card>
            </Col>
          </Row>
        </Col>
      </Row>

      <Card title="Attendance History" className="mt-6">
        <Table
          columns={columns}
          dataSource={attendanceData}
          pagination={{ pageSize: 10 }}
        />
      </Card>
    </div>
  );
};