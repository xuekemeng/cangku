import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';

const CarDetail = () => {
  const { id } = useParams();
  const { cars, user } = useSelector(state => state.car);
  const car = cars.find(item => item.id === Number(id));

  if (!car) return <div>车辆不存在</div>;

  return (
    <div style={{ padding: "10px" }}>
      <h2>{car.brand} {car.model} 详情</h2>
      <p>城市：{car.city}</p>
      <p>价格：{car.price}万</p>
      <p>发布时间：{car.date}</p>
      
      {/* 电话显示 */}
      <div>
        车主电话：
        {user.isLogin ? car.phone : <span style={{ color: "red" }}>请先登录</span>}
      </div>
    </div>
  );
};

export default CarDetail;