/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import {
  Card,
  Form,
  Input,
  Button,
  Avatar,
  Row,
  Col,
  Divider,
  Space,
} from "antd";
import { UserOutlined, EditOutlined } from "@ant-design/icons";
import { PageHeader } from "../../components/common/PageHeader";
import { useSelector } from "react-redux";
import { RootState } from "../../store";

export const UserProfile: React.FC = () => {
  const { user } = useSelector((state: RootState) => state.auth);
  const [editing, setEditing] = React.useState(false);

  const handleSave = (values: any) => {
    console.log("Save profile:", values);
    setEditing(false);
  };

  return (
    <div>
      <PageHeader
        title="My Profile"
        subTitle="Manage your personal information"
        extra={
          <Button
            type="primary"
            icon={<EditOutlined />}
            onClick={() => setEditing(!editing)}
          >
            {editing ? "Cancel" : "Edit Profile"}
          </Button>
        }
      />

      <Row gutter={[24, 24]}>
        <Col xs={24} lg={8}>
          <Card className="text-center">
            <Space direction="vertical" size="large">
              <Avatar size={120} src={user?.avatar} icon={<UserOutlined />} />
              <div>
                <h3 className="text-lg font-semibold mb-1">{user?.fullName}</h3>
                <p className="text-gray-500">{user?.email}</p>
                <p className="text-blue-600 font-medium">
                  {user?.role.toUpperCase()}
                </p>
              </div>
            </Space>
          </Card>
        </Col>

        <Col xs={24} lg={16}>
          <Card title="Personal Information">
            <Form
              layout="vertical"
              onFinish={handleSave}
              initialValues={{
                fullName: user?.fullName,
                email: user?.email,
                username: user?.username,
                phone: "+84 123 456 789",
                address: "123 Street, District 1, Ho Chi Minh City",
                emergencyContact: "+84 987 654 321",
              }}
            >
              <Row gutter={16}>
                <Col xs={24} md={12}>
                  <Form.Item name="fullName" label="Full Name">
                    <Input disabled={!editing} />
                  </Form.Item>
                </Col>
                <Col xs={24} md={12}>
                  <Form.Item name="email" label="Email">
                    <Input disabled={!editing} />
                  </Form.Item>
                </Col>
                <Col xs={24} md={12}>
                  <Form.Item name="username" label="Username">
                    <Input disabled />
                  </Form.Item>
                </Col>
                <Col xs={24} md={12}>
                  <Form.Item name="phone" label="Phone Number">
                    <Input disabled={!editing} />
                  </Form.Item>
                </Col>
                <Col xs={24}>
                  <Form.Item name="address" label="Address">
                    <Input disabled={!editing} />
                  </Form.Item>
                </Col>
                <Col xs={24} md={12}>
                  <Form.Item name="emergencyContact" label="Emergency Contact">
                    <Input disabled={!editing} />
                  </Form.Item>
                </Col>
              </Row>

              {editing && (
                <div className="flex justify-end">
                  <Space>
                    <Button onClick={() => setEditing(false)}>Cancel</Button>
                    <Button type="primary" htmlType="submit">
                      Save Changes
                    </Button>
                  </Space>
                </div>
              )}
            </Form>
          </Card>
        </Col>
      </Row>
    </div>
  );
};
