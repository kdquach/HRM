/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useState } from "react";
import {
  Button,
  Tag,
  Card,
  Form,
  Input,
  Select,
  DatePicker,
  Space,
  Row,
  Col,
} from "antd";
import { CalendarOutlined } from "@ant-design/icons";
import { DataTable } from "../../components/common/DataTable";
import { PageHeader } from "../../components/common/PageHeader";
import { FormModal } from "../../components/common/FormModal";
import { LeaveRequest } from "../../types";
import { LEAVE_TYPES } from "../../utils/constants";
import { formatDate, getStatusColor } from "../../utils/helpers";

const { RangePicker } = DatePicker;
const { TextArea } = Input;
const { Option } = Select;

export const UserLeaveRequests: React.FC = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [leaveRequests] = useState<LeaveRequest[]>([
    {
      id: "1",
      employeeId: "current-user",
      employeeName: "Current User",
      leaveType: "Annual Leave",
      startDate: "2024-02-01",
      endDate: "2024-02-05",
      reason: "Family vacation",
      status: "pending",
      appliedDate: "2024-01-15",
    },
    {
      id: "2",
      employeeId: "current-user",
      employeeName: "Current User",
      leaveType: "Sick Leave",
      startDate: "2024-01-10",
      endDate: "2024-01-12",
      reason: "Medical treatment",
      status: "approved",
      appliedDate: "2024-01-08",
    },
  ]);

  const handleSubmitRequest = (values: any) => {
    console.log("Submit leave request:", values);
    setModalOpen(false);
  };

  const columns = [
    {
      title: "Leave Type",
      dataIndex: "leaveType",
      key: "leaveType",
    },
    {
      title: "Start Date",
      dataIndex: "startDate",
      key: "startDate",
      render: (date: string) => formatDate(date),
    },
    {
      title: "End Date",
      dataIndex: "endDate",
      key: "endDate",
      render: (date: string) => formatDate(date),
    },
    {
      title: "Duration",
      key: "duration",
      render: (record: LeaveRequest) => {
        const start = new Date(record.startDate);
        const end = new Date(record.endDate);
        const days =
          Math.ceil((end.getTime() - start.getTime()) / (1000 * 3600 * 24)) + 1;
        return `${days} day${days > 1 ? "s" : ""}`;
      },
    },
    {
      title: "Reason",
      dataIndex: "reason",
      key: "reason",
      ellipsis: true,
    },
    {
      title: "Applied Date",
      dataIndex: "appliedDate",
      key: "appliedDate",
      render: (date: string) => formatDate(date),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status: string) => (
        <Tag color={getStatusColor(status)}>{status.toUpperCase()}</Tag>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="My Leave Requests"
        subTitle="Submit and track your leave requests"
        showAddButton
        onAdd={() => setModalOpen(true)}
        addButtonText="Request Leave"
      />

      <Row gutter={[24, 24]} className="mb-6">
        <Col xs={24} sm={8}>
          <Card>
            <div className="text-center">
              <CalendarOutlined className="text-2xl text-blue-600 mb-2" />
              <div className="text-2xl font-bold text-blue-600">15</div>
              <div className="text-gray-600">Annual Leave Balance</div>
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card>
            <div className="text-center">
              <CalendarOutlined className="text-2xl text-green-600 mb-2" />
              <div className="text-2xl font-bold text-green-600">10</div>
              <div className="text-gray-600">Sick Leave Balance</div>
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card>
            <div className="text-center">
              <CalendarOutlined className="text-2xl text-orange-600 mb-2" />
              <div className="text-2xl font-bold text-orange-600">5</div>
              <div className="text-gray-600">Used This Year</div>
            </div>
          </Card>
        </Col>
      </Row>

      <DataTable
        columns={columns}
        dataSource={leaveRequests}
        searchPlaceholder="Search leave requests..."
      />

      <FormModal
        title="Submit Leave Request"
        open={modalOpen}
        onCancel={() => setModalOpen(false)}
        onFinish={handleSubmitRequest}
      >
        <Form.Item
          name="leaveType"
          label="Leave Type"
          rules={[{ required: true, message: "Please select leave type" }]}
        >
          <Select placeholder="Select leave type">
            {LEAVE_TYPES.map((type) => (
              <Option key={type} value={type}>
                {type}
              </Option>
            ))}
          </Select>
        </Form.Item>

        <Form.Item
          name="dateRange"
          label="Leave Period"
          rules={[{ required: true, message: "Please select leave period" }]}
        >
          <RangePicker className="w-full" />
        </Form.Item>

        <Form.Item
          name="reason"
          label="Reason"
          rules={[{ required: true, message: "Please provide reason" }]}
        >
          <TextArea rows={4} placeholder="Enter reason for leave..." />
        </Form.Item>
      </FormModal>
    </div>
  );
};
