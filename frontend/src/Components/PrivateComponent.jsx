// Components/PrivateComponent.jsx
import { Navigate, Outlet } from 'react-router-dom';


const PrivateComponent = () => {
  const isAuthed = !!localStorage.getItem('user');

  return isAuthed ? <Outlet /> : <Navigate to="/signup" replace />;
};

export default PrivateComponent;
