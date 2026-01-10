import { useDispatch, useSelector } from 'react-redux';
import { login } from '../redux/carSlice';

const Header = () => {
  const dispatch = useDispatch();
  const { isLogin } = useSelector(state => state.car.user);

  return (
    <div style={{ padding: "10px", borderBottom: "1px solid #ccc" }}>
      {/* 城市选择 */}
      <span>城市：保定</span>
      
      {/* 登录按钮 */}
      <button 
        style={{ marginLeft: "20px" }}
        onClick={() => dispatch(login())}
      >
        {isLogin ? "已登录" : "登录"}
      </button>
      
      {/* 搜索框 */}
      <input type="text" placeholder="搜索车型" style={{ marginLeft: "20px" }} />
    </div>
  );
};

export default Header;