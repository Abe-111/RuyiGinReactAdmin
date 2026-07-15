import React, { useEffect, useState } from 'react';
import { Row, Col, Card, Statistic, Spin, Tag, theme, Space } from 'antd';
import { ArrowUpOutlined, ArrowDownOutlined, RiseOutlined, TeamOutlined, ShoppingCartOutlined, NotificationOutlined } from '@ant-design/icons';
import { fetchStatistics, StatisticItem } from '../mock';

const ICON_MAP: Record<string, React.ReactNode> = {
  '总用户数': <TeamOutlined />,
  '今日访问': <RiseOutlined />,
  '订单数量': <ShoppingCartOutlined />,
  '系统消息': <NotificationOutlined />,
};

export default function Dashboard() {
  const [data, setData] = useState<StatisticItem[]>([]);
  const [loading, setLoading] = useState(true);
  const { token } = theme.useToken();

  useEffect(() => {
    fetchStatistics().then((res) => {
      setData(res);
      setLoading(false);
    });
  }, []);

  return (
    <div>
      <h2 style={{ marginBottom: 24, color: token.colorTextHeading }}>首页概览</h2>

      <Spin spinning={loading} tip="加载中...">
        <Row gutter={[16, 16]}>
          {data.map((item) => (
            <Col xs={24} sm={12} lg={6} key={item.title}>
              <Card hoverable style={{ borderRadius: 12 }}>
                <Statistic
                  title={
                    <Space>
                      <span style={{ color: item.color, fontSize: 18 }}>{ICON_MAP[item.title]}</span>
                      {item.title}
                    </Space>
                  }
                  value={item.value}
                  suffix={item.unit}
                  valueStyle={{ color: item.color, fontWeight: 700, fontSize: 28 }}
                />
                <div style={{ marginTop: 12 }}>
                  {item.trend !== undefined && item.trend !== 0 ? (
                    <Tag
                      color={item.trend > 0 ? 'success' : 'error'}
                      icon={item.trend > 0 ? <ArrowUpOutlined /> : <ArrowDownOutlined />}
                    >
                      {Math.abs(item.trend)}%
                    </Tag>
                  ) : (
                    <Tag>持平</Tag>
                  )}
                  <span style={{ color: '#888', marginLeft: 8 }}>较上月</span>
                </div>
              </Card>
            </Col>
          ))}
        </Row>
      </Spin>

      <Row gutter={[16, 16]} style={{ marginTop: 24 }}>
        <Col xs={24} lg={16}>
          <Card title="最近动态" style={{ borderRadius: 12, minHeight: 360 }}>
            <p>🎉 系统于 2026 年 7 月 15 日完成初始化</p>
            <p>📊 今日新增用户 128 人，订单转化率为 6.8%</p>
            <p>🔔 待处理系统消息 5 条，请及时查看</p>
            <p>⚙️ 服务器运行正常，CPU 占用率 12%，内存占用 34%</p>
          </Card>
        </Col>
        <Col xs={24} lg={8}>
          <Card title="快捷入口" style={{ borderRadius: 12, minHeight: 360 }}>
            <p>用户管理</p>
            <p>数据统计</p>
            <p>系统设置</p>
          </Card>
        </Col>
      </Row>
    </div>
  );
}
