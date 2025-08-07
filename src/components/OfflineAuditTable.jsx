// OfflineAuditTable.jsx
import React, { useEffect, useState } from 'react';
import { Table, Button, Popconfirm, Form, Input, Modal } from 'antd';
import { deleteEntry,getAllEntries, updateEntry } from '../utils/db';

const OfflineAuditTable = ({ refresh }) => {
  const [entries, setEntries] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form] = Form.useForm();

  const fetchEntries = async () => {
    const data = await getAllEntries();
    setEntries(data.reverse()); // show latest first
  };

  useEffect(() => {
    fetchEntries();
  }, [refresh]);

  const handleDelete = async (id) => {
    await deleteEntry(id);
    fetchEntries();
  };

  const handleEdit = (record) => {
    form.setFieldsValue(record);
    setEditing(record);
  };

  const handleUpdate = async () => {
    const values = await form.validateFields();
    await updateEntry({ ...editing, ...values });
    setEditing(null);
    fetchEntries();
  };

  const columns = [
    { title: 'Area', dataIndex: 'area', key: 'area' },
    { title: 'Auditor', dataIndex: 'auditor', key: 'auditor' },
    { title: 'Notes', dataIndex: 'notes', key: 'notes' },
    {
      title: 'Created At',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (value) => new Date(value).toLocaleString(),
    },
    {
      title: 'Global TimeZone',
      dataIndex: 'globalTimeZone',
      key: 'globalTimeZone',
    },
    {
      title: 'India Time (primary)',
      dataIndex: 'primaryTimeZone',
      key: 'primaryTimeZone',
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, record) => (
        <>
          <Button type="link" onClick={() => handleEdit(record)}>Edit</Button>
          <Popconfirm title="Sure to delete?" onConfirm={() => handleDelete(record.id)}>
            <Button type="link" danger>Delete</Button>
          </Popconfirm>
        </>
      ),
    },
  ];

  return (
    <>
      <Table rowKey="id" dataSource={entries} columns={columns} />

      <Modal
        title="Edit Entry"
        open={!!editing}
        onCancel={() => setEditing(null)}
        onOk={handleUpdate}
        okText="Update"
      >
        <Form form={form} layout="vertical">
          <Form.Item name="area" label="Area" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="auditor" label="Auditor" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="notes" label="Notes">
            <Input.TextArea rows={3} />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};

export default OfflineAuditTable;
