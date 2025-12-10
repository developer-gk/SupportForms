import { Routes, Route, Navigate } from 'react-router-dom';
import Home from '@/pages/Home';
import Login from '@/pages/Login';
import NotFound from '@/pages/NotFound';
import PALLET_ENGINE_INFO from '@/pages/PALLET_ENGINE_INFO'

const App = () => {
  const token = localStorage.getItem('token');

  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/PALLET_ENGINE_INFO" element={<PALLET_ENGINE_INFO/>} />
      <Route path="/PageNotFound" element={<NotFound />} />
      <Route path="/Home" element={token ? <Home /> : <Navigate to="/login" />} />
    </Routes>
  );
};

export default App;
