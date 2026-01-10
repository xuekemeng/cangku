import { useSelector } from 'react-redux';
import CarItem from './CarItem';

const CarList = () => {
  const { cars, filter } = useSelector(state => state.car);

  // 筛选逻辑
  const filteredCars = cars
    .filter(car => car.city === filter.city)
    .filter(car => !filter.brand || car.brand === filter.brand)
    .filter(car => !filter.model || car.model === filter.model)
    // 排序
    .sort((a, b) => {
      if (filter.sort === "latest") {
        return new Date(b.date) - new Date(a.date);
      } else {
        return a.price - b.price;
      }
    });

  return (
    <div style={{ padding: "10px" }}>
      {filteredCars.map(car => (
        <CarItem key={car.id} car={car} />
      ))}
    </div>
  );
};

export default CarList;