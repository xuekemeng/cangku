import { useDispatch, useSelector } from 'react-redux';
import { setFilter } from '../redux/carSlice';

const FilterBar = () => {
  const dispatch = useDispatch();
  const { filter } = useSelector(state => state.car);

  // 品牌列表
  const brands = ["大众", "奥迪", "宝马"];
  // 车型列表
  const models = ["朗逸", "A6L", "3系"];

  return (
    <div style={{ padding: "10px", borderBottom: "1px solid #ccc" }}>
      {/* 品牌筛选 */}
      <div>
        品牌：
        {brands.map(brand => (
          <button
            key={brand}
            style={{ 
              margin: "0 5px", 
              backgroundColor: filter.brand === brand ? "#f00" : "#fff" 
            }}
            onClick={() => dispatch(setFilter({ brand }))}
          >
            {brand}
          </button>
        ))}
      </div>

      {/* 车型筛选 */}
      <div style={{ marginTop: "10px" }}>
        车型：
        {models.map(model => (
          <button
            key={model}
            style={{ 
              margin: "0 5px", 
              backgroundColor: filter.model === model ? "#f00" : "#fff" 
            }}
            onClick={() => dispatch(setFilter({ model }))}
          >
            {model}
          </button>
        ))}
      </div>

      {/* 排序筛选 */}
      <div style={{ marginTop: "10px" }}>
        排序：
        <button
          style={{ backgroundColor: filter.sort === "latest" ? "#f00" : "#fff" }}
          onClick={() => dispatch(setFilter({ sort: "latest" }))}
        >
          最新发布
        </button>
        <button
          style={{ marginLeft: "5px", backgroundColor: filter.sort === "price" ? "#f00" : "#fff" }}
          onClick={() => dispatch(setFilter({ sort: "price" }))}
        >
          价格
        </button>
      </div>

      {/* 已选条件 */}
      <div style={{ marginTop: "10px" }}>
        已选：
        {filter.city} / {filter.brand || "全部品牌"} / {filter.model || "全部车型"}
      </div>
    </div>
  );
};

export default FilterBar;