import React from 'react';
import { useNavigate } from 'react-router-dom';

const My = () => {
  const navigate = useNavigate();

  // 退出登录：清除你存储的token，跳登录页
  const handleLogout = () => {
    localStorage.removeItem('token'); // 清除token（和你登录页存的一致）
    navigate('/login');
  };

  const pageStyle = {
    maxWidth: '800px',
    margin: '0 auto',
    textAlign: 'center',
  };

  const titleStyle = {
    color: '#333333',
    fontSize: '24px',
    marginBottom: '20px',
  };



  const logoutBtnStyle = {
    padding: '10px 20px',
    backgroundColor: '#ff4444',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    fontSize: '16px',
    cursor: 'pointer',
  };

  return (
    <div style={pageStyle}>
      <h1 style={titleStyle}>我的</h1>
      <button style={logoutBtnStyle} onClick={handleLogout}>
        退出登录
      </button>
    </div>
  );
};

export default My;