import React, { useEffect, useState } from 'react';
import { Table, Tag, Spin, Button, Space, Avatar } from 'antd';
import { motion } from 'framer-motion';
import { UserOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { fetchUsers, UserItem } from '../mock';
import TiltCard from '../components/TiltCard';

const COLUMNS = [
  {
    title: '用户信息',
    dataIndex: 'name',
    key: 'name',
    render: (name: string, record: UserItem) => (
      <Space>
        <Avatar
          style={{
            background: record.status === 'active'
              ? 'linear-gradient(135deg, #00d4ff, #1a3b8b)'
              : 'linear-gradient(135deg, #9ca3af, #4b5563)',
          }}
        >
          {name[0]}
        </Avatar>
        <span style={{ color: '#fff', fontWeight: 500 }}>{name}</span>
      </Space>
    ),
  },
  { title: '角色', dataIndex: 'role', key: 'role' },
  {
    title: '状态',
    dataIndex: 'status',
    key: 'status',
    render: (status: string) => (
      <Tag
        color={status === 'active' ? 'success' : 'default'}
        style={{ border: 'none', borderRadius: 10 }}
      >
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
        <Button type="link" icon={<EditOutlined />} size="small" style={{ color: '#00d4ff' }}>
          编辑
        </Button>
        <Button type="link" icon={<DeleteOutlined />} danger size="small">
          删除
        </Button>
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
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <TiltCard className="glass-card" style={{ padding: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
          <UserOutlined style={{ color: '#00d4ff', fontSize: 22 }} />
          <h2 style={{ margin: 0, color: '#fff', fontSize: 22 }}>用户管理</h2>
        </div>
        <Spin spinning={loading} tip="加载中...">
          <Table
            rowKey="id"
            columns={COLUMNS}
            dataSource={users}
            pagination={{ pageSize: 5 }}
          />
        </Spin>
      </TiltCard>
    </motion.div>
  );
}
