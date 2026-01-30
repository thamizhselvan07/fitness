import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const ProtectedRoute = ({ children, role }) => {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (role && user.role !== role) {
    // Special case: Trainers can access Admin routes (simplified for MVP)
    if (role === 'admin' && user.role === 'trainer') {
      return children;
    }
    // If user role doesn't match, redirect
    return <Navigate to={user.role === 'admin' ? '/admin' : '/member'} replace />;
  }

  return children;
};

export default ProtectedRoute;