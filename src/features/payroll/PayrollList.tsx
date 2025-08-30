import React, { useState } from 'react';
import { Tag, Space, Button } from 'antd';
import { DataTable } from '../../components/common/DataTable';
import { PageHeader } from '../../components/common/PageHeader';
import { Payroll } from '../../types';
import { formatCurrency, formatDate, getStatusColor } from '../../utils/helpers';

export const PayrollList: React.FC = () => {
  const [payrolls] = useState<Payroll[]>([
    {
      id: '1',
      employeeId: '1',
      employeeName: 'John Doe',
      baseSalary: 15000000,
      allowances: 2000000,
      deductions: 1500000,
      netSalary: 15500000,
      payPeriod: '2024-01',
      status: 'paid',
    },
    {
      id: '2',
      employeeId: '2',
      employeeName: 'Jane Smith',
      baseSalary: 18000000,
      allowances: 2500000,
      deductions: 1800000,
      netSalary: 18700000,
      payPeriod: '2024-01',
      status: 'processed',
    },
  ]);

  const handleAdd = () => {
    console.log('Add payroll');
  };

  const handleEdit = (payroll: Payroll) => {
    console.log('Edit payroll:', payroll);
  };

  const handleDelete = (id: string) => {
    console.log('Delete payroll:', id);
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
      title: 'Pay Period',
      dataIndex: 'payPeriod',
      key: 'payPeriod',
    },
    {
      title: 'Base Salary',
      dataIndex: 'baseSalary',
      key: 'baseSalary',
      render: (amount: number) => formatCurrency(amount),
    },
    {
      title: 'Allowances',
      dataIndex: 'allowances',
      key: 'allowances',
      render: (amount: number) => (
        <span className="text-green-600">{formatCurrency(amount)}</span>
      ),
    },
    {
      title: 'Deductions',
      dataIndex: 'deductions',
      key: 'deductions',
      render: (amount: number) => (
        <span className="text-red-600">{formatCurrency(amount)}</span>
      ),
    },
    {
      title: 'Net Salary',
      dataIndex: 'netSalary',
      key: 'netSalary',
      render: (amount: number) => (
        <span className="font-semibold text-blue-600">{formatCurrency(amount)}</span>
      ),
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
        title="Payroll Management"
        subTitle="Manage employee salaries and payments"
        showAddButton
        onAdd={handleAdd}
        addButtonText="Generate Payroll"
      />

      <DataTable
        columns={columns}
        dataSource={payrolls}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchPlaceholder="Search payroll records..."
      />
    </div>
  );
};