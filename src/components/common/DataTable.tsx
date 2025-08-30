import React, { useState } from 'react';
import { Table, Input, Space, Button, Popconfirm } from 'antd';
import { SearchOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';

interface DataTableProps {
  columns: ColumnsType<any>;
  dataSource: any[];
  loading?: boolean;
  onEdit?: (record: any) => void;
  onDelete?: (id: string) => void;
  searchPlaceholder?: string;
  rowKey?: string;
}

export const DataTable: React.FC<DataTableProps> = ({
  columns,
  dataSource,
  loading = false,
  onEdit,
  onDelete,
  searchPlaceholder = 'Search...',
  rowKey = 'id',
}) => {
  const [searchText, setSearchText] = useState('');
  const [filteredData, setFilteredData] = useState(dataSource);

  React.useEffect(() => {
    setFilteredData(dataSource);
  }, [dataSource]);

  const handleSearch = (value: string) => {
    setSearchText(value);
    const filtered = dataSource.filter((item) =>
      Object.values(item).some((val) =>
        String(val).toLowerCase().includes(value.toLowerCase())
      )
    );
    setFilteredData(filtered);
  };

  const actionColumn = {
    title: 'Actions',
    key: 'actions',
    width: 120,
    render: (_: any, record: any) => (
      <Space size="small">
        {onEdit && (
          <Button
            type="text"
            icon={<EditOutlined />}
            onClick={() => onEdit(record)}
            className="text-blue-600 hover:text-blue-800"
          />
        )}
        {onDelete && (
          <Popconfirm
            title="Are you sure you want to delete this item?"
            onConfirm={() => onDelete(record[rowKey])}
            okText="Yes"
            cancelText="No"
          >
            <Button
              type="text"
              icon={<DeleteOutlined />}
              className="text-red-600 hover:text-red-800"
            />
          </Popconfirm>
        )}
      </Space>
    ),
  };

  const tableColumns = [...columns];
  if (onEdit || onDelete) {
    tableColumns.push(actionColumn);
  }

  return (
    <div className="bg-white">
      <div className="p-4 border-b border-gray-200">
        <Input
          placeholder={searchPlaceholder}
          prefix={<SearchOutlined />}
          value={searchText}
          onChange={(e) => handleSearch(e.target.value)}
          className="max-w-xs"
        />
      </div>
      <Table
        columns={tableColumns}
        dataSource={filteredData}
        loading={loading}
        rowKey={rowKey}
        pagination={{
          pageSize: 10,
          showSizeChanger: true,
          showQuickJumper: true,
          showTotal: (total, range) =>
            `${range[0]}-${range[1]} of ${total} items`,
        }}
        scroll={{ x: 800 }}
      />
    </div>
  );
};