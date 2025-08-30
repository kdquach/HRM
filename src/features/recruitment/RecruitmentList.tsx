import React, { useState } from 'react';
import { Tag, Space, Button } from 'antd';
import { DataTable } from '../../components/common/DataTable';
import { PageHeader } from '../../components/common/PageHeader';
import { Job, Candidate } from '../../types';
import { formatDate, getStatusColor } from '../../utils/helpers';

export const RecruitmentList: React.FC = () => {
  const [jobs] = useState<Job[]>([
    {
      id: '1',
      title: 'Senior Software Engineer',
      department: 'IT',
      location: 'Ho Chi Minh City',
      type: 'full-time',
      salary: { min: 20000000, max: 35000000 },
      description: 'Looking for an experienced software engineer...',
      requirements: ['React', 'TypeScript', '3+ years experience'],
      status: 'open',
      postedDate: '2024-01-10',
    },
    {
      id: '2',
      title: 'HR Specialist',
      department: 'HR',
      location: 'Ha Noi',
      type: 'full-time',
      salary: { min: 12000000, max: 18000000 },
      description: 'HR specialist to support recruitment...',
      requirements: ['HR experience', 'Communication skills'],
      status: 'open',
      postedDate: '2024-01-08',
    },
  ]);

  const handleAdd = () => {
    console.log('Add job posting');
  };

  const handleEdit = (job: Job) => {
    console.log('Edit job:', job);
  };

  const handleDelete = (id: string) => {
    console.log('Delete job:', id);
  };

  const columns = [
    {
      title: 'Job Title',
      dataIndex: 'title',
      key: 'title',
      render: (title: string) => (
        <span className="font-medium text-blue-600">{title}</span>
      ),
    },
    {
      title: 'Department',
      dataIndex: 'department',
      key: 'department',
    },
    {
      title: 'Location',
      dataIndex: 'location',
      key: 'location',
    },
    {
      title: 'Type',
      dataIndex: 'type',
      key: 'type',
      render: (type: string) => (
        <Tag>{type.replace('-', ' ').toUpperCase()}</Tag>
      ),
    },
    {
      title: 'Salary Range',
      key: 'salary',
      render: (record: Job) => (
        <span>
          {(record.salary.min / 1000000).toFixed(0)}M - {(record.salary.max / 1000000).toFixed(0)}M VND
        </span>
      ),
    },
    {
      title: 'Posted Date',
      dataIndex: 'postedDate',
      key: 'postedDate',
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
        title="Recruitment"
        subTitle="Manage job postings and candidates"
        showAddButton
        onAdd={handleAdd}
        addButtonText="Post New Job"
        extra={
          <Space>
            <Button>View Candidates</Button>
            <Button>Export</Button>
          </Space>
        }
      />

      <DataTable
        columns={columns}
        dataSource={jobs}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchPlaceholder="Search job postings..."
      />
    </div>
  );
};