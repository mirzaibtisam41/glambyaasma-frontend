import {useSelector} from 'react-redux';
import {Navigate, Outlet} from 'react-router-dom';

const ProtectedRoute = ({redirectPath = '/login'}) => {
  const isLoggedIn = useSelector((state) => state.user.isLoggedIn);

  if (!isLoggedIn) {
    return <Navigate to={redirectPath} replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
