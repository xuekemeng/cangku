import { Link } from 'react-router-dom';

const CarItem = ({ car }) => {
  return (
    <div style={{ padding: "10px", border: "1px solid #ccc", margin: "10px 0" }}>
      <h3>{car.brand} {car.model}</h3>
      <p>价格：{car.price}万</p>
      <p>发布时间：{car.date}</p>
      <Link to={`/detail/${car.id}`}>查看详情</Link>
    </div>
  );
};

export default CarItem;