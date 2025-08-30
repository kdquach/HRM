import React, { useState } from 'react';
import { Tag, Space, Button } from 'antd';
import { DataTable } from '../../components/common/DataTable';
import { PageHeader } from '../../components/common/PageHeader';
import { LeaveRequest } from '../../types';
import { formatDate, getStatusColor } from '../../utils/helpers';

export const LeaveList: React.FC = () => {
  const [leaveRequests] = useState<LeaveRequest[]>([
    {
      id: '1',
      employeeId: '1',
      employeeName: 'John Doe',
      leaveType: 'Annual Leave',
      startDate: '2024-02-01',
      endDate: '2024-02-05',
      reason: 'Family vacation',
      status: 'pending',
      appliedDate: '2024-01-15',
    },
    {
      id: '2',
      employeeId: '2',
      employeeName: 'Jane Smith',
      leaveType: 'Sick Leave',
      startDate: '2024-01-20',
      endDate: '2024-01-22',
      reason: 'Medical treatment',
      status: 'approved',
      appliedDate: '2024-01-18',
    },
  ]);

  const handleEdit = (leave: LeaveRequest) => {
    console.log('Edit leave:', leave);
  };

  const handleDelete = (id: string) => {
    console.log('Delete leave:', id);
  };

  const columns = [
    {
      title: 'Employee',
      dataIndex: 'employeeName',
      key: 'employeeName',
      render: (name: string) => (
        <span className="font-medium">{name}</span>
      ),
    },
    {
      title: 'Leave Type',
      dataIndex: 'leaveType',
      key: 'leaveType',
    },
    {
      title: 'Start Date',
      dataIndex: 'startDate',
      key: 'startDate',
      render: (date: string) => formatDate(date),
    },
    {
      title: 'End Date',
      dataIndex: 'endDate',
      key: 'endDate',
      render: (date: string) => formatDate(date),
    },
    {
      title: 'Duration',
      key: 'duration',
      render: (record: LeaveRequest) => {
        const start = new Date(record.startDate);
        const end = new Date(record.endDate);
        const days = Math.ceil((end.getTime() - start.getTime()) / (1000 * 3600 * 24)) + 1;
        return `${days} day${days > 1 ? 's' : ''}`;
      },
    },
    {
      title: 'Reason',
      dataIndex: 'reason',
      key: 'reason',
      ellipsis: true,
    },
    {
      title: 'Applied Date',
      dataIndex: 'appliedDate',
      key: 'appliedDate',
      render: (date: string) => formatDate(date),
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag color={getStatusColor(status)}>
          {status.toUpperCase()}
        </Tag>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="Leave Management"
        subTitle="Manage employee leave requests"
        extra={
          <Space>
            <Button>Export</Button>
            <Button type="primary">Leave Settings</Button>
          </Space>
        }
      />

      <DataTable
        columns={columns}
        dataSource={leaveRequests}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchPlaceholder="Search leave requests..."
      />
    </div>
  );
};