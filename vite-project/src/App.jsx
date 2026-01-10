import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import FilterBar from './components/FilterBar';
import CarList from './components/CarList';
import CarDetail from './components/CarDetail';

const App = () => {
  return (
    <Router>
      <Header />
      <FilterBar />
      <Routes>
        <Route path="/" element={<CarList />} />
        <Route path="/detail/:id" element={<CarDetail />} />
      </Routes>
    </Router>
  );
};

export default App;