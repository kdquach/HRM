import React, { useEffect } from 'react';
import { Form, Input, Select, DatePicker, InputNumber, Upload, Avatar } from 'antd';
import { UserOutlined, UploadOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import { FormModal } from '../../components/common/FormModal';
import { Employee } from '../../types';
import { employeeAPI } from '../../api/employees';
import { EMPLOYEE_STATUS } from '../../utils/constants';
import { showSuccess, showError, validateEmail, validatePhone } from '../../utils/helpers';

const { Option } = Select;

interface EmployeeFormProps {
  open: boolean;
  onCancel: () => void;
  onSave: () => void;
  employee?: Employee | null;
}

export const EmployeeForm: React.FC<EmployeeFormProps> = ({
  open,
  onCancel,
  onSave,
  employee,
}) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = React.useState(false);

  useEffect(() => {
    if (employee && open) {
      form.setFieldsValue({
        ...employee,
        hireDate: dayjs(employee.hireDate),
      });
    } else if (open) {
      form.resetFields();
    }
  }, [employee, open, form]);

  const handleFinish = async (values: any) => {
    try {
      setLoading(true);
      const employeeData = {
        ...values,
        hireDate: values.hireDate.format('YYYY-MM-DD'),
      };

      if (employee) {
        await employeeAPI.update(employee.id, employeeData);
        showSuccess('Employee updated successfully');
      } else {
        await employeeAPI.create(employeeData);
        showSuccess('Employee created successfully');
      }

      onSave();
    } catch (error) {
      showError(employee ? 'Failed to update employee' : 'Failed to create employee');
    } finally {
      setLoading(false);
    }
  };

  return (
    <FormModal
      title={employee ? 'Edit Employee' : 'Add New Employee'}
      open={open}
      onCancel={onCancel}
      onFinish={handleFinish}
      confirmLoading={loading}
      width={700}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Form.Item
          name="firstName"
          label="First Name"
          rules={[{ required: true, message: 'Please enter first name' }]}
        >
          <Input placeholder="Enter first name" />
        </Form.Item>

        <Form.Item
          name="lastName"
          label="Last Name"
          rules={[{ required: true, message: 'Please enter last name' }]}
        >
          <Input placeholder="Enter last name" />
        </Form.Item>

        <Form.Item
          name="email"
          label="Email"
          rules={[
            { required: true, message: 'Please enter email' },
            { validator: (_, value) => validateEmail(value) ? Promise.resolve() : Promise.reject('Invalid email format') }
          ]}
        >
          <Input placeholder="Enter email address" />
        </Form.Item>

        <Form.Item
          name="phone"
          label="Phone"
          rules={[
            { required: true, message: 'Please enter phone number' },
            { validator: (_, value) => validatePhone(value) ? Promise.resolve() : Promise.reject('Invalid phone number') }
          ]}
        >
          <Input placeholder="Enter phone number" />
        </Form.Item>

        <Form.Item
          name="position"
          label="Position"
          rules={[{ required: true, message: 'Please enter position' }]}
        >
          <Input placeholder="Enter position" />
        </Form.Item>

        <Form.Item
          name="departmentId"
          label="Department"
          rules={[{ required: true, message: 'Please select department' }]}
        >
          <Select placeholder="Select department">
            <Option value="1">Human Resources</Option>
            <Option value="2">Information Technology</Option>
            <Option value="3">Finance</Option>
            <Option value="4">Marketing</Option>
            <Option value="5">Operations</Option>
          </Select>
        </Form.Item>

        <Form.Item
          name="salary"
          label="Salary (VND)"
          rules={[{ required: true, message: 'Please enter salary' }]}
        >
          <InputNumber
            className="w-full"
            min={0}
            formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
            parser={(value) => value!.replace(/\$\s?|(,*)/g, '')}
            placeholder="Enter salary"
          />
        </Form.Item>

        <Form.Item
          name="hireDate"
          label="Hire Date"
          rules={[{ required: true, message: 'Please select hire date' }]}
        >
          <DatePicker className="w-full" placeholder="Select hire date" />
        </Form.Item>

        <Form.Item
          name="status"
          label="Status"
          rules={[{ required: true, message: 'Please select status' }]}
        >
          <Select placeholder="Select status">
            <Option value={EMPLOYEE_STATUS.ACTIVE}>Active</Option>
            <Option value={EMPLOYEE_STATUS.INACTIVE}>Inactive</Option>
            <Option value={EMPLOYEE_STATUS.TERMINATED}>Terminated</Option>
          </Select>
        </Form.Item>
      </div>
    </FormModal>
  );
};