// src/App.js
import React, { useEffect, useState } from "react";
import { Row, Col, Spin, Input, Modal, Form, Button } from "antd";
import UserCard from "./components/UserCard";

const { Search } = Input;

function App() {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingUser, setEditingUser] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = Form.useForm();

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((r) => r.json())
      .then((data) => {
        setUsers(data);
        setFilteredUsers(data);
        setLoading(false);
      })
      .catch((e) => {
        console.error(e);
        setLoading(false);
      });
  }, []);

  const onSearch = (value) => {
    const q = value.trim().toLowerCase();
    if (!q) return setFilteredUsers(users);
    setFilteredUsers(
      users.filter(
        (u) =>
          u.name.toLowerCase().includes(q) ||
          u.email.toLowerCase().includes(q)
      )
    );
  };

  const handleEdit = (user) => {
    setEditingUser(user);
    form.setFieldsValue(user);
    setIsModalOpen(true);
  };

  const handleSave = (values) => {
    const updated = users.map((u) => (u.id === editingUser.id ? { ...u, ...values } : u));
    setUsers(updated);
    setFilteredUsers(updated);
    setIsModalOpen(false);
    setEditingUser(null);
    form.resetFields();
  };

  return (
    <div style={{ padding: 20 }}>
      <h2 style={{ textAlign: "center" }}>User Profiles</h2>

      <div style={{ maxWidth: 600, margin: "0 auto 20px" }}>
        <Search placeholder="Search by name or email" allowClear enterButton onSearch={onSearch} />
      </div>

      {loading ? (
        <div style={{ textAlign: "center", marginTop: 60 }}>
          <Spin size="large" />
        </div>
      ) : (
        <Row gutter={[16, 16]}>
          {filteredUsers.map((user) => (
            <Col xs={24} sm={12} md={8} lg={6} key={user.id}>
              <UserCard user={user} onEdit={handleEdit} />
            </Col>
          ))}
        </Row>
      )}

      <Modal
        title="Edit User"
        open={isModalOpen}
        onCancel={() => { setIsModalOpen(false); setEditingUser(null); form.resetFields(); }}
        footer={null}
      >
        <Form layout="vertical" form={form} initialValues={editingUser} onFinish={handleSave}>
          <Form.Item name="name" label="Name" rules={[{ required: true, message: "Please enter name" }]}>
            <Input />
          </Form.Item>
          <Form.Item name="email" label="Email" rules={[{ required: true, message: "Please enter email" }]}>
            <Input />
          </Form.Item>
          <Form.Item name="phone" label="Phone">
            <Input />
          </Form.Item>
          <Form.Item name="website" label="Website">
            <Input />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit">Save</Button>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}

export default App;

