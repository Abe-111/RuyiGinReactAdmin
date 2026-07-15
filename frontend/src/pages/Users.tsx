import React, { useEffect, useState } from 'react';
import { Table, Tag, Spin, Button, Space, Card } from 'antd';
import { fetchUsers, UserItem } from '../mock';

const COLUMNS = [
  { title: 'ID', dataIndex: 'id', key: 'id' },
  { title: '姓名', dataIndex: 'name', key: 'name' },
  { title: '角色', dataIndex: 'role', key: 'role' },
  {
    title: '状态',
    dataIndex: 'status',
    key: 'status',
    render: (status: string) => (
      <Tag color={status === 'active' ? 'success' : 'default'}>
        {status === 'active' ? '启用' : '禁用'}
      </Tag>
    ),
  },
  { title: '邮箱', dataIndex: 'email', key: 'email' },
  { title: '创建时间', dataIndex: 'createdAt', key: 'createdAt' },
  {
    title: '操作',
    key: 'action',
    render: () => (
      <Space size="middle">
        <Button type="link" size="small">编辑</Button>
        <Button type="link" danger size="small">删除</Button>
      </Space>
    ),
  },
];

export default function Users() {
  const [users, setUsers] = useState<UserItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers().then((res) => {
      setUsers(res);
      setLoading(false);
    });
  }, []);

  return (
    <Card title="用户管理" style={{ borderRadius: 12 }}>
      <Spin spinning={loading} tip="加载中...">
        <Table rowKey="id" columns={COLUMNS} dataSource={users} pagination={{ pageSize: 5 }} />
      </Spin>
    </Card>
  );
}
