import React, { useState } from 'react';
import { Layout, Menu, Avatar, Badge, Space } from 'antd';
import {
  AppstoreOutlined,
  UserOutlined,
  SettingOutlined,
  BellOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  DashboardOutlined,
} from '@ant-design/icons';
import { motion, AnimatePresence } from 'framer-motion';
import Dashboard from './pages/Dashboard';
import Users from './pages/Users';
import Particles from './components/Particles';

const { Header, Sider, Content } = Layout;

const MENU_ITEMS = [
  { key: 'dashboard', icon: <DashboardOutlined />, label: '首页概览' },
  { key: 'users', icon: <UserOutlined />, label: '用户管理' },
  { key: 'settings', icon: <SettingOutlined />, label: '系统设置' },
];

export default function App() {
  const [activeKey, setActiveKey] = useState('dashboard');
  const [collapsed, setCollapsed] = useState(false);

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
    <Layout style={{ height: '100vh', overflow: 'hidden' }} className="ruyi-gradient-bg tech-grid-bg">
      <Particles />

      {/* 顶部 */}
      <Header
        className="header-glow"
        style={{
          height: 64,
          padding: '0 24px',
          background: 'rgba(10, 25, 47, 0.7)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(0, 212, 255, 0.2)',
          color: '#fff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          zIndex: 100,
        }}
      >
        <Space size={16} align="center">
          <motion.div
            onClick={() => setCollapsed(!collapsed)}
            style={{ cursor: 'pointer', fontSize: 18, color: '#00d4ff' }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            {collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
          </motion.div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #00d4ff, #7c3aed)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 18,
                fontWeight: 'bold',
                boxShadow: '0 0 20px rgba(0, 212, 255, 0.4)',
              }}
            >
              如
            </div>
            <h1 style={{ margin: 0, fontSize: 20, fontWeight: 600, letterSpacing: 2 }}>
              如意国风科技蓝管理系统
            </h1>
          </div>
        </Space>

        <Space size={24} align="center">
          <Badge count={5} size="small" offset={[-2, 2]}>
            <BellOutlined style={{ fontSize: 20, color: '#00d4ff', cursor: 'pointer' }} />
          </Badge>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '6px 12px',
              borderRadius: 20,
              background: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid rgba(255, 255, 255, 0.15)',
            }}
          >
            <Avatar
              style={{
                background: 'linear-gradient(135deg, #00d4ff, #1a3b8b)',
                color: '#fff',
                boxShadow: '0 0 10px rgba(0, 212, 255, 0.4)',
              }}
            >
              豆
            </Avatar>
            <span style={{ color: '#fff', fontWeight: 500 }}>豆沙包</span>
          </div>
        </Space>
      </Header>

      <Layout style={{ background: 'transparent', zIndex: 10 }}>
        {/* 左侧菜单 */}
        <Sider
          trigger={null}
          collapsible
          collapsed={collapsed}
          width={200}
          collapsedWidth={64}
          style={{
            background: 'rgba(10, 25, 47, 0.6)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            borderRight: '1px solid rgba(0, 212, 255, 0.15)',
            zIndex: 50,
          }}
        >
          <Menu
            mode="inline"
            selectedKeys={[activeKey]}
            style={{ height: '100%', borderRight: 0, background: 'transparent', paddingTop: 16 }}
            items={MENU_ITEMS}
            onClick={(e) => setActiveKey(e.key)}
          />
        </Sider>

        {/* 内容区 */}
        <Content
          style={{
            padding: 24,
            overflow: 'auto',
            position: 'relative',
          }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeKey}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </Content>
      </Layout>
    </Layout>
  );
}
