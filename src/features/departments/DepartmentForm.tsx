import React, { useEffect } from 'react';
import { Form, Input, InputNumber, Select } from 'antd';
import { FormModal } from '../../components/common/FormModal';
import { Department } from '../../types';
import { departmentAPI } from '../../api/departments';
import { showSuccess, showError } from '../../utils/helpers';

const { Option } = Select;
const { TextArea } = Input;

interface DepartmentFormProps {
  open: boolean;
  onCancel: () => void;
  onSave: () => void;
  department?: Department | null;
}

export const DepartmentForm: React.FC<DepartmentFormProps> = ({
  open,
  onCancel,
  onSave,
  department,
}) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = React.useState(false);

  useEffect(() => {
    if (department && open) {
      form.setFieldsValue(department);
    } else if (open) {
      form.resetFields();
    }
  }, [department, open, form]);

  const handleFinish = async (values: any) => {
    try {
      setLoading(true);

      if (department) {
        await departmentAPI.update(department.id, values);
        showSuccess('Department updated successfully');
      } else {
        await departmentAPI.create(values);
        showSuccess('Department created successfully');
      }

      onSave();
    } catch (error) {
      showError(department ? 'Failed to update department' : 'Failed to create department');
    } finally {
      setLoading(false);
    }
  };

  return (
    <FormModal
      title={department ? 'Edit Department' : 'Add New Department'}
      open={open}
      onCancel={onCancel}
      onFinish={handleFinish}
      confirmLoading={loading}
    >
      <Form.Item
        name="name"
        label="Department Name"
        rules={[{ required: true, message: 'Please enter department name' }]}
      >
        <Input placeholder="Enter department name" />
      </Form.Item>

      <Form.Item
        name="description"
        label="Description"
        rules={[{ required: true, message: 'Please enter description' }]}
      >
        <TextArea 
          rows={3} 
          placeholder="Enter department description" 
        />
      </Form.Item>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Form.Item
          name="budget"
          label="Budget (VND)"
          rules={[{ required: true, message: 'Please enter budget' }]}
        >
          <InputNumber
            className="w-full"
            min={0}
            formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
            parser={(value) => value!.replace(/\$\s?|(,*)/g, '')}
            placeholder="Enter budget"
          />
        </Form.Item>

        <Form.Item
          name="status"
          label="Status"
          rules={[{ required: true, message: 'Please select status' }]}
        >
          <Select placeholder="Select status">
            <Option value="active">Active</Option>
            <Option value="inactive">Inactive</Option>
          </Select>
        </Form.Item>
      </div>

      <Form.Item
        name="managerId"
        label="Manager"
      >
        <Select placeholder="Select manager" allowClear>
          <Option value="1">John Doe</Option>
          <Option value="2">Jane Smith</Option>
          <Option value="3">Mike Johnson</Option>
        </Select>
      </Form.Item>
    </FormModal>
  );
};