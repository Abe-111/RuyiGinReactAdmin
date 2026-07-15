export interface StatisticItem {
  title: string;
  value: string | number;
  unit?: string;
  trend?: number;
  color?: string;
}

export interface UserItem {
  id: number;
  name: string;
  role: string;
  status: 'active' | 'inactive';
  email: string;
  createdAt: string;
}

// Mock 统计数据
export const mockStatistics: StatisticItem[] = [
  { title: '总用户数', value: 12480, unit: '人', trend: 12.5, color: '#1a3b8b' },
  { title: '今日访问', value: 3421, unit: '次', trend: 8.2, color: '#2563eb' },
  { title: '订单数量', value: 856, unit: '单', trend: -3.1, color: '#f59e0b' },
  { title: '系统消息', value: 18, unit: '条', trend: 0, color: '#10b981' },
];

// Mock 用户列表
export const mockUsers: UserItem[] = [
  { id: 1, name: '张无忌', role: '管理员', status: 'active', email: 'wuji@ruyi.com', createdAt: '2026-07-01' },
  { id: 2, name: '赵敏', role: '运营', status: 'active', email: 'zhaomin@ruyi.com', createdAt: '2026-07-05' },
  { id: 3, name: '周芷若', role: '编辑', status: 'inactive', email: 'zhiruo@ruyi.com', createdAt: '2026-06-20' },
  { id: 4, name: '令狐冲', role: '用户', status: 'active', email: 'linghu@ruyi.com', createdAt: '2026-07-10' },
  { id: 5, name: '任盈盈', role: '用户', status: 'active', email: 'yingying@ruyi.com', createdAt: '2026-07-12' },
];

// 模拟 API 请求
export const fetchStatistics = (): Promise<StatisticItem[]> => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockStatistics), 600);
  });
};

export const fetchUsers = (): Promise<UserItem[]> => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockUsers), 800);
  });
};
