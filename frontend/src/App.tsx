import React, { useState } from 'react';
import { Layout, Menu, theme, Avatar, Badge, Space } from 'antd';
import {
  AppstoreOutlined,
  UserOutlined,
  SettingOutlined,
  BellOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
} from '@ant-design/icons';
import Dashboard from './pages/Dashboard';
import Users from './pages/Users';

const { Header, Sider, Content } = Layout;

const MENU_ITEMS = [
  { key: 'dashboard', icon: <AppstoreOutlined />, label: '首页' },
  { key: 'users', icon: <UserOutlined />, label: '用户管理' },
  { key: 'settings', icon: <SettingOutlined />, label: '系统设置' },
];

export default function App() {
  const [activeKey, setActiveKey] = useState('dashboard');
  const [collapsed, setCollapsed] = useState(false);

  const {
    token: { colorBgContainer },
  } = theme.useToken();

  const renderContent = () => {
    switch (activeKey) {
      case 'users':
        return <Users />;
      case 'dashboard':
      default:
        return <Dashboard />;
    }
  };

  return (
    <Layout style={{ height: '100vh', overflow: 'hidden' }}>
      {/* 顶部 */}
      <Header
        style={{
          height: 64,
          padding: '0 24px',
          background: 'linear-gradient(90deg, #1a3b8b 0%, #2563eb 100%)',
          color: '#fff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
          zIndex: 10,
        }}
      >
        <Space size={16}>
          <div
            onClick={() => setCollapsed(!collapsed)}
            style={{ cursor: 'pointer', fontSize: 18 }}
          >
            {collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
          </div>
          <h1 style={{ margin: 0, fontSize: 20, fontWeight: 600, letterSpacing: 1 }}>
            如意国风科技蓝管理系统
          </h1>
        </Space>

        <Space size={24}>
          <Badge count={5} size="small">
            <BellOutlined style={{ fontSize: 18, color: '#fff', cursor: 'pointer' }} />
          </Badge>
          <Space>
            <Avatar style={{ backgroundColor: '#fff', color: '#1a3b8b' }}>豆</Avatar>
            <span>豆沙包</span>
          </Space>
        </Space>
      </Header>

      <Layout>
        {/* 左侧菜单 */}
        <Sider
          trigger={null}
          collapsible
          collapsed={collapsed}
          width={200}
          collapsedWidth={64}
          style={{
            background: colorBgContainer,
            boxShadow: '2px 0 8px rgba(0,0,0,0.05)',
          }}
        >
          <Menu
            mode="inline"
            selectedKeys={[activeKey]}
            style={{ height: '100%', borderRight: 0 }}
            items={MENU_ITEMS}
            onClick={(e) => setActiveKey(e.key)}
          />
        </Sider>

        {/* 内容区 */}
        <Content
          style={{
            padding: 24,
            background: '#f4f6fa',
            overflow: 'auto',
          }}
        >
          {renderContent()}
        </Content>
      </Layout>
    </Layout>
  );
}
