import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { store } from './redux/store';
import App from './App';

// 挂载React应用到页面的root节点
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  // 包裹Provider，让整个应用可以访问Redux的store
  <Provider store={store}>
    <App />
  </Provider>
);