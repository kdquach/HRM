import React, { useState, useEffect } from 'react';
import { Tag, Space } from 'antd';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../store';
import { setDepartments, setLoading } from '../../store/slices/departmentSlice';
import { DataTable } from '../../components/common/DataTable';
import { PageHeader } from '../../components/common/PageHeader';
import { DepartmentForm } from './DepartmentForm';
import { Department } from '../../types';
import { departmentAPI } from '../../api/departments';
import { formatCurrency, getStatusColor, showSuccess, showError } from '../../utils/helpers';

export const DepartmentList: React.FC = () => {
  const dispatch = useDispatch();
  const { departments, loading } = useSelector((state: RootState) => state.departments);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingDepartment, setEditingDepartment] = useState<Department | null>(null);

  useEffect(() => {
    fetchDepartments();
  }, []);

  const fetchDepartments = async () => {
    try {
      dispatch(setLoading(true));
      const data = await departmentAPI.getAll();
      dispatch(setDepartments(data));
    } catch (error) {
      showError('Failed to fetch departments');
    } finally {
      dispatch(setLoading(false));
    }
  };

  const handleAdd = () => {
    setEditingDepartment(null);
    setModalOpen(true);
  };

  const handleEdit = (department: Department) => {
    setEditingDepartment(department);
    setModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    try {
      await departmentAPI.delete(id);
      await fetchDepartments();
      showSuccess('Department deleted successfully');
    } catch (error) {
      showError('Failed to delete department');
    }
  };

  const handleModalClose = () => {
    setModalOpen(false);
    setEditingDepartment(null);
  };

  const handleSave = async () => {
    await fetchDepartments();
    handleModalClose();
  };

  const columns = [
    {
      title: 'Department Name',
      dataIndex: 'name',
      key: 'name',
      render: (name: string) => (
        <span className="font-medium">{name}</span>
      ),
    },
    {
      title: 'Description',
      dataIndex: 'description',
      key: 'description',
      ellipsis: true,
    },
    {
      title: 'Employees',
      dataIndex: 'employeeCount',
      key: 'employeeCount',
      render: (count: number) => (
        <span className="text-blue-600 font-medium">{count} employees</span>
      ),
    },
    {
      title: 'Budget',
      dataIndex: 'budget',
      key: 'budget',
      render: (budget: number) => formatCurrency(budget),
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
        title="Departments"
        subTitle="Manage organizational departments"
        showAddButton
        onAdd={handleAdd}
        addButtonText="Add Department"
      />

      <DataTable
        columns={columns}
        dataSource={departments}
        loading={loading}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchPlaceholder="Search departments..."
      />

      <DepartmentForm
        open={modalOpen}
        onCancel={handleModalClose}
        onSave={handleSave}
        department={editingDepartment}
      />
    </div>
  );
};