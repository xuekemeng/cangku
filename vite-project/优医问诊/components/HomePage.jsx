import React, { useState } from 'react';

// 确保useState在组件顶层调用
const HomePage = () => {
  const [isFollowed, setIsFollowed] = useState(false);

  return (
    <div style={{ minHeight: 'calc(100vh - 70px)', backgroundColor: '#f5f5f7' }}>
      {/* 顶部导航栏 */}
      <div style={{ backgroundColor: '#00bfa5', padding: '10px 15px', color: '#fff' }}>
        <h2 style={{ margin: 0, fontSize: '20px' }}>优医</h2>
      </div>

      {/* 搜索栏 */}
      <div style={{ padding: '10px 15px', backgroundColor: '#00bfa5' }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          backgroundColor: '#fff',
          borderRadius: '20px',
          padding: '8px 15px',
          fontSize: '14px',
          color: '#999'
        }}>
          <span>🔍</span>
          <span style={{ marginLeft: '8px' }}>搜一搜：疾病症状/医生/健康知识</span>
        </div>
      </div>

      {/* 功能按钮区 */}
      <div style={{ backgroundColor: '#fff', padding: '15px 0', marginBottom: '10px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap' }}>
          {/* 第一排功能 */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '30%', marginBottom: '15px' }}>
            <div style={{
              width: '60px',
              height: '60px',
              borderRadius: '10px',
              backgroundColor: '#e0f2f1',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '24px'
            }}>👨</div>
            <span style={{ fontSize: '12px', marginTop: '5px' }}>问医生</span>
            <span style={{ fontSize: '10px', color: '#999' }}>按科室查询医生</span>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '30%', marginBottom: '15px' }}>
            <div style={{
              width: '60px',
              height: '60px',
              borderRadius: '10px',
              backgroundColor: '#e1f5fe',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '24px'
            }}>⚡</div>
            <span style={{ fontSize: '12px', marginTop: '5px' }}>极速问诊</span>
            <span style={{ fontSize: '10px', color: '#999' }}>20s医生极速回复</span>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '30%', marginBottom: '15px' }}>
            <div style={{
              width: '60px',
              height: '60px',
              borderRadius: '10px',
              backgroundColor: '#fff3e0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '24px'
            }}>💊</div>
            <span style={{ fontSize: '12px', marginTop: '5px' }}>开药门诊</span>
            <span style={{ fontSize: '10px', color: '#999' }}>线上买药更方便</span>
          </div>

          {/* 第二排功能 */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '22%' }}>
            <div style={{
              width: '50px',
              height: '50px',
              borderRadius: '8px',
              backgroundColor: '#e8f5e9',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '18px'
            }}>📦</div>
            <span style={{ fontSize: '12px', marginTop: '5px' }}>药品订单</span>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '22%' }}>
            <div style={{
              width: '50px',
              height: '50px',
              borderRadius: '8px',
              backgroundColor: '#f3e5f5',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '18px'
            }}>📄</div>
            <span style={{ fontSize: '12px', marginTop: '5px' }}>健康档案</span>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '22%' }}>
            <div style={{
              width: '50px',
              height: '50px',
              borderRadius: '8px',
              backgroundColor: '#e3f2fd',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '18px'
            }}>📝</div>
            <span style={{ fontSize: '12px', marginTop: '5px' }}>我的处方</span>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '22%' }}>
            <div style={{
              width: '50px',
              height: '50px',
              borderRadius: '8px',
              backgroundColor: '#fff8e1',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '18px'
            }}>🔍</div>
            <span style={{ fontSize: '12px', marginTop: '5px' }}>疾病查询</span>
          </div>
        </div>
      </div>

      {/* 新人礼包横幅 */}
      <div style={{
        backgroundColor: '#ff6e40',
        color: '#fff',
        borderRadius: '8px',
        margin: '0 15px 15px',
        padding: '15px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div>
          <h3 style={{ margin: '0 0 5px', fontSize: '22px' }}>新人大礼包</h3>
          <button style={{
            backgroundColor: '#fff',
            color: '#ff6e40',
            border: 'none',
            borderRadius: '20px',
            padding: '5px 15px',
            fontSize: '14px',
            cursor: 'pointer'
          }}>立即领取</button>
        </div>
        <div style={{ fontSize: '60px' }}>🎁</div>
      </div>

      {/* 资讯推荐区 */}
      <div style={{ backgroundColor: '#fff', margin: '0 15px 15px', borderRadius: '8px', padding: '15px' }}>
        {/* 标签栏 */}
        <div style={{ display: 'flex', marginBottom: '15px' }}>
          <span style={{ marginRight: '20px', color: '#999' }}>关注</span>
          <span style={{ marginRight: '20px', color: '#00bfa5', fontWeight: 'bold' }}>推荐</span>
          <span style={{ marginRight: '20px', color: '#999' }}>减脂</span>
          <span style={{ color: '#999' }}>饮食</span>
        </div>

        {/* 资讯卡片 */}
        <div style={{ display: 'flex', marginBottom: '15px' }}>
          <div style={{
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            backgroundColor: '#e0f2f1',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '24px',
            marginRight: '10px'
          }}>👨</div>
          
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontWeight: 'bold' }}>王医生</span>
              <button 
                style={{
                  backgroundColor: isFollowed ? '#f5f5f5' : '#e0f2f1',
                  color: isFollowed ? '#666' : '#00bfa5',
                  border: isFollowed ? '1px solid #ddd' : 'none',
                  borderRadius: '20px',
                  padding: '3px 10px',
                  fontSize: '12px',
                  cursor: 'pointer'
                }}
                onClick={() => setIsFollowed(!isFollowed)}
              >
                {isFollowed ? '已关注' : '+关注'}
              </button>
            </div>
            
            <span style={{ fontSize: '12px', color: '#999' }}>中山大学肿瘤防治中心 胃肠外科 副...</span>
            <h4 style={{ margin: '8px 0' }}>克服面试紧张的技巧</h4>
            <div style={{ display: 'flex', fontSize: '12px', color: '#999' }}>
              <span style={{ marginRight: '15px' }}>克服面试紧张的技巧</span>
              <span>第一：客观看待紧张情绪</span>
            </div>
            <p style={{ fontSize: '12px', color: '#666', marginTop: '5px' }}>
              很多考生一想到自己面试时可能会紧张，心里便...
            </p>
          </div>
        </div>


      </div>
    </div>
  );
};

export default HomePage;