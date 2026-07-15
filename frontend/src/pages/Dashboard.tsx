import React, { useEffect, useState } from 'react';
import { Row, Col, Tag, Spin } from 'antd';
import {
  ArrowUpOutlined,
  ArrowDownOutlined,
  RiseOutlined,
  TeamOutlined,
  ShoppingCartOutlined,
  NotificationOutlined,
  ThunderboltOutlined,
  RadarChartOutlined,
} from '@ant-design/icons';
import { motion } from 'framer-motion';
import { fetchStatistics, StatisticItem } from '../mock';
import AnimatedNumber from '../components/AnimatedNumber';
import TiltCard from '../components/TiltCard';
import GlowingButton from '../components/GlowingButton';

const ICON_MAP: Record<string, React.ReactNode> = {
  '总用户数': <TeamOutlined />,
  '今日访问': <RiseOutlined />,
  '订单数量': <ShoppingCartOutlined />,
  '系统消息': <NotificationOutlined />,
};

const COLOR_MAP: Record<string, string> = {
  '总用户数': '#00d4ff',
  '今日访问': '#3b82f6',
  '订单数量': '#f59e0b',
  '系统消息': '#10b981',
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function Dashboard() {
  const [data, setData] = useState<StatisticItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStatistics().then((res) => {
      setData(res);
      setLoading(false);
    });
  }, []);

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        style={{ marginBottom: 28 }}
      >
        <h2 style={{ margin: 0, color: '#fff', fontSize: 26, fontWeight: 600 }}>
          <RadarChartOutlined style={{ marginRight: 12, color: '#00d4ff' }} />
          首页概览
        </h2>
        <p style={{ margin: '8px 0 0 0', color: 'rgba(255,255,255,0.6)' }}>
          实时监控平台核心数据，洞察业务发展趋势
        </p>
      </motion.div>

      <Spin spinning={loading} tip="数据加载中...">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <Row gutter={[20, 20]}>
            {data.map((item) => (
              <Col xs={24} sm={12} lg={6} key={item.title}>
                <motion.div variants={itemVariants}>
                  <TiltCard className="glass-card breathing-border" style={{ padding: '24px 20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                      <div
                        style={{
                          width: 48,
                          height: 48,
                          borderRadius: 12,
                          background: `linear-gradient(135deg, ${COLOR_MAP[item.title]}33, ${COLOR_MAP[item.title]}11)`,
                          border: `1px solid ${COLOR_MAP[item.title]}44`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: 22,
                          color: COLOR_MAP[item.title],
                          boxShadow: `0 0 20px ${COLOR_MAP[item.title]}33`,
                        }}
                      >
                        {ICON_MAP[item.title]}
                      </div>
                      <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: 14 }}>{item.title}</span>
                    </div>

                    <div style={{ marginBottom: 12 }}>
                      <AnimatedNumber
                        value={item.value as number}
                        suffix={item.unit}
                        style={{ fontSize: 32, fontWeight: 700, color: COLOR_MAP[item.title] }}
                      />
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      {item.trend !== undefined && item.trend !== 0 ? (
                        <Tag
                          color={item.trend > 0 ? 'success' : 'error'}
                          icon={item.trend > 0 ? <ArrowUpOutlined /> : <ArrowDownOutlined />}
                          style={{ borderRadius: 10, border: 'none' }}
                        >
                          {Math.abs(item.trend)}%
                        </Tag>
                      ) : (
                        <Tag style={{ borderRadius: 10, border: 'none', background: 'rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.7)' }}>
                          持平
                        </Tag>
                      )}
                      <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 12 }}>较上月</span>
                    </div>
                  </TiltCard>
                </motion.div>
              </Col>
            ))}
          </Row>
        </motion.div>
      </Spin>

      <Row gutter={[20, 20]} style={{ marginTop: 24 }}>
        <Col xs={24} lg={16}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <TiltCard className="glass-card" style={{ padding: 24, minHeight: 360 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
                <ThunderboltOutlined style={{ color: '#00d4ff', fontSize: 20 }} />
                <h3 style={{ margin: 0, color: '#fff', fontSize: 18 }}>最近动态</h3>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {[
                  { icon: '🎉', text: '系统于 2026 年 7 月 15 日完成初始化升级' },
                  { icon: '📊', text: '今日新增用户 128 人，订单转化率为 6.8%' },
                  { icon: '🔔', text: '待处理系统消息 5 条，请及时查看' },
                  { icon: '⚙️', text: '服务器运行正常，CPU 占用率 12%，内存占用 34%' },
                  { icon: '🚀', text: '新功能模块「数据可视化大屏」开发中' },
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                    style={{
                      padding: '14px 18px',
                      borderRadius: 12,
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(255,255,255,0.08)',
                      color: 'rgba(255,255,255,0.85)',
                    }}
                  >
                    <span style={{ marginRight: 10 }}>{item.icon}</span>
                    {item.text}
                  </motion.div>
                ))}
              </div>
            </TiltCard>
          </motion.div>
        </Col>
        <Col xs={24} lg={8}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <TiltCard className="glass-card" style={{ padding: 24, minHeight: 360 }}>
              <h3 style={{ margin: '0 0 20px 0', color: '#fff', fontSize: 18 }}>快捷入口</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {['用户管理', '数据统计', '系统设置', '权限配置', '日志审计'].map((text, index) => (
                  <GlowingButton key={index}>{text}</GlowingButton>
                ))}
              </div>
            </TiltCard>
          </motion.div>
        </Col>
      </Row>
    </div>
  );
}
