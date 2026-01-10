import { createSlice } from '@reduxjs/toolkit';

// 模拟车辆数据
const mockCars = [
  { id: 1, city: "保定", brand: "大众", model: "朗逸", price: 12, date: "2026-01-01", phone: "13800138000" },
  { id: 2, city: "保定", brand: "奥迪", model: "A6L", price: 35, date: "2026-01-05", phone: "13900139000" },
  { id: 3, city: "石家庄", brand: "宝马", model: "3系", price: 28, date: "2026-01-03", phone: "13700137000" },
];

const initialState = {
  cars: mockCars,
  filter: {
    city: "保定",    // 默认城市
    brand: "",       // 选中品牌
    model: "",       // 选中车型
    sort: "latest"   // 排序方式：latest/price
  },
  user: { isLogin: false } // 登录状态
};

const carSlice = createSlice({
  name: 'car',
  initialState,
  reducers: {
    // 更新筛选条件
    setFilter: (state, action) => {
      state.filter = { ...state.filter, ...action.payload };
    },
    // 登录
    login: (state) => {
      state.user.isLogin = true;
    },
    // 登出
    logout: (state) => {
      state.user.isLogin = false;
    }
  }
});

// 导出actions
export const { setFilter, login, logout } = carSlice.actions;

// 导出reducer
export default carSlice.reducer;