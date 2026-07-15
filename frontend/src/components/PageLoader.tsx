import React from 'react';

export default function PageLoader() {
  return (
    <div className="page-loader">
      <div className="page-loader-spinner" />
      <p style={{ marginTop: 20, color: 'rgba(255,255,255,0.7)', letterSpacing: 2 }}>
        如意国风科技蓝 · 加载中
      </p>
    </div>
  );
}
