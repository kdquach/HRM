import React, { useState, useEffect } from 'react';
import { Button, Tag, Avatar, Space } from 'antd';
import { UserOutlined, PlusOutlined } from '@ant-design/icons';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../store';
import { setEmployees, setLoading } from '../../store/slices/employeeSlice';
import { DataTable } from '../../components/common/DataTable';
import { PageHeader } from '../../components/common/PageHeader';
import { EmployeeForm } from './EmployeeForm';
import { Employee } from '../../types';
import { employeeAPI } from '../../api/employees';
import { formatCurrency, formatDate, getStatusColor, showSuccess, showError } from '../../utils/helpers';

export const EmployeeList: React.FC = () => {
  const dispatch = useDispatch();
  const { employees, loading } = useSelector((state: RootState) => state.employees);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      dispatch(setLoading(true));
      const data = await employeeAPI.getAll();
      dispatch(setEmployees(data));
    } catch (error) {
      showError('Failed to fetch employees');
    } finally {
      dispatch(setLoading(false));
    }
  };

  const handleAdd = () => {
    setEditingEmployee(null);
    setModalOpen(true);
  };

  const handleEdit = (employee: Employee) => {
    setEditingEmployee(employee);
    setModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    try {
      await employeeAPI.delete(id);
      await fetchEmployees();
      showSuccess('Employee deleted successfully');
    } catch (error) {
      showError('Failed to delete employee');
    }
  };

  const handleModalClose = () => {
    setModalOpen(false);
    setEditingEmployee(null);
  };

  const handleSave = async () => {
    await fetchEmployees();
    handleModalClose();
  };

  const columns = [
    {
      title: 'Employee',
      key: 'employee',
      render: (record: Employee) => (
        <Space>
          <Avatar src={record.avatar} icon={<UserOutlined />} />
          <div>
            <div className="font-medium">{`${record.firstName} ${record.lastName}`}</div>
            <div className="text-gray-500 text-sm">{record.email}</div>
          </div>
        </Space>
      ),
    },
    {
      title: 'Position',
      dataIndex: 'position',
      key: 'position',
    },
    {
      title: 'Department',
      dataIndex: 'departmentId',
      key: 'departmentId',
      render: (departmentId: string) => departmentId || 'Not assigned',
    },
    {
      title: 'Salary',
      dataIndex: 'salary',
      key: 'salary',
      render: (salary: number) => formatCurrency(salary),
    },
    {
      title: 'Hire Date',
      dataIndex: 'hireDate',
      key: 'hireDate',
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
        title="Employees"
        subTitle="Manage your organization's employees"
        showAddButton
        onAdd={handleAdd}
        addButtonText="Add Employee"
      />

      <DataTable
        columns={columns}
        dataSource={employees}
        loading={loading}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchPlaceholder="Search employees..."
      />

      <EmployeeForm
        open={modalOpen}
        onCancel={handleModalClose}
        onSave={handleSave}
        employee={editingEmployee}
      />
    </div>
  );
};