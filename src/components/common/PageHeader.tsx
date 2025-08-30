import React from 'react';
import { PageHeader as AntPageHeader, Button, Space } from 'antd';
import { PlusOutlined } from '@ant-design/icons';

interface PageHeaderProps {
  title: string;
  subTitle?: string;
  showAddButton?: boolean;
  onAdd?: () => void;
  addButtonText?: string;
  extra?: React.ReactNode;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  subTitle,
  showAddButton = false,
  onAdd,
  addButtonText = 'Add New',
  extra,
}) => {
  return (
    <div className="bg-white p-6 mb-6 border-b border-gray-200">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900 mb-1">{title}</h1>
          {subTitle && <p className="text-gray-600">{subTitle}</p>}
        </div>
        <Space>
          {extra}
          {showAddButton && (
            <Button type="primary" icon={<PlusOutlined />} onClick={onAdd}>
              {addButtonText}
            </Button>
          )}
        </Space>
      </div>
    </div>
  );
};