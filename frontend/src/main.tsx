import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import { ConfigProvider } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import App from './App';
import PageLoader from './components/PageLoader';
import './styles/theme.css';

function Root() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <React.StrictMode>
      <ConfigProvider
        locale={zhCN}
        theme={{
          token: {
            colorPrimary: '#00e5ff',
            colorBgContainer: 'rgba(255, 255, 255, 0.06)',
            colorText: 'rgba(255, 255, 255, 0.95)',
            colorTextSecondary: 'rgba(255, 255, 255, 0.7)',
            colorBorder: 'rgba(255, 255, 255, 0.15)',
            borderRadius: 12,
          },
          components: {
            Menu: {
              colorItemBg: 'transparent',
              colorItemBgSelected: 'rgba(0, 229, 255, 0.15)',
              colorItemText: 'rgba(255, 255, 255, 0.8)',
              colorItemTextSelected: '#00e5ff',
              colorItemTextHover: '#ffffff',
              colorSubItemBg: 'transparent',
            },
            Card: {
              colorBgContainer: 'rgba(255, 255, 255, 0.06)',
              colorBorderSecondary: 'rgba(255, 255, 255, 0.1)',
            },
            Table: {
              colorBgContainer: 'rgba(255, 255, 255, 0.06)',
              colorText: 'rgba(255, 255, 255, 0.9)',
              colorTextHeading: 'rgba(255, 255, 255, 0.95)',
              colorBorderSecondary: 'rgba(255, 255, 255, 0.1)',
            },
            Pagination: {
              colorBgContainer: 'rgba(255, 255, 255, 0.06)',
              colorText: 'rgba(255, 255, 255, 0.8)',
            },
          },
        }}
      >
        {loading && <PageLoader />}
        <App />
      </ConfigProvider>
    </React.StrictMode>
  );
}

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(<Root />);
