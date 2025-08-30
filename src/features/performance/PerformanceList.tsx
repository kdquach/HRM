import React, { useState } from 'react';
import { Tag, Progress, Space, Button } from 'antd';
import { DataTable } from '../../components/common/DataTable';
import { PageHeader } from '../../components/common/PageHeader';
import { Performance } from '../../types';
import { getStatusColor } from '../../utils/helpers';

export const PerformanceList: React.FC = () => {
  const [performances] = useState<Performance[]>([
    {
      id: '1',
      employeeId: '1',
      employeeName: 'John Doe',
      reviewPeriod: 'Q4 2023',
      score: 85,
      goals: ['Complete React project', 'Improve TypeScript skills'],
      feedback: 'Excellent performance this quarter',
      reviewerId: 'manager1',
      status: 'completed',
    },
    {
      id: '2',
      employeeId: '2',
      employeeName: 'Jane Smith',
      reviewPeriod: 'Q4 2023',
      score: 92,
      goals: ['Lead team project', 'Mentor junior developers'],
      feedback: 'Outstanding leadership and technical skills',
      reviewerId: 'manager1',
      status: 'completed',
    },
  ]);

  const handleAdd = () => {
    console.log('Add performance review');
  };

  const handleEdit = (performance: Performance) => {
    console.log('Edit performance:', performance);
  };

  const handleDelete = (id: string) => {
    console.log('Delete performance:', id);
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return '#52c41a';
    if (score >= 80) return '#1890ff';
    if (score >= 70) return '#fa8c16';
    return '#f5222d';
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
      title: 'Review Period',
      dataIndex: 'reviewPeriod',
      key: 'reviewPeriod',
    },
    {
      title: 'Score',
      dataIndex: 'score',
      key: 'score',
      render: (score: number) => (
        <Space>
          <Progress
            percent={score}
            size="small"
            strokeColor={getScoreColor(score)}
            style={{ width: 80 }}
          />
          <span className="font-medium">{score}/100</span>
        </Space>
      ),
    },
    {
      title: 'Goals Count',
      dataIndex: 'goals',
      key: 'goals',
      render: (goals: string[]) => (
        <span className="text-blue-600">{goals.length} goals</span>
      ),
    },
    {
      title: 'Feedback',
      dataIndex: 'feedback',
      key: 'feedback',
      ellipsis: true,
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
        title="Performance Management"
        subTitle="Track and manage employee performance reviews"
        showAddButton
        onAdd={handleAdd}
        addButtonText="New Review"
        extra={
          <Space>
            <Button>Review Templates</Button>
            <Button>Export Reports</Button>
          </Space>
        }
      />

      <DataTable
        columns={columns}
        dataSource={performances}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchPlaceholder="Search performance reviews..."
      />
    </div>
  );
};