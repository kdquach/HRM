import React from 'react';
import { Modal, Form, Button } from 'antd';

interface FormModalProps {
  title: string;
  open: boolean;
  onCancel: () => void;
  onFinish: (values: any) => void;
  children: React.ReactNode;
  confirmLoading?: boolean;
  width?: number;
}

export const FormModal: React.FC<FormModalProps> = ({
  title,
  open,
  onCancel,
  onFinish,
  children,
  confirmLoading = false,
  width = 600,
}) => {
  const [form] = Form.useForm();

  const handleFinish = (values: any) => {
    onFinish(values);
  };

  const handleCancel = () => {
    form.resetFields();
    onCancel();
  };

  return (
    <Modal
      title={title}
      open={open}
      onCancel={handleCancel}
      width={width}
      footer={null}
      destroyOnClose
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={handleFinish}
        preserve={false}
      >
        {children}
        <div className="flex justify-end space-x-2 mt-6 pt-4 border-t border-gray-200">
          <Button onClick={handleCancel}>
            Cancel
          </Button>
          <Button type="primary" htmlType="submit" loading={confirmLoading}>
            Save
          </Button>
        </div>
      </Form>
    </Modal>
  );
};