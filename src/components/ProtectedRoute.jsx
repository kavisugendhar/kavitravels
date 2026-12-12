import { Navigate, useLocation } from 'react-router-dom';
import { useAuth, homePathFor } from '../context/AuthContext.jsx';

<<<<<<< HEAD
// roles = ['Agent'] -> Agent mattum. Login pannala na /account. Vera role na avanga own dashboard.
=======
// roles = ['Agent'] -> Agent only. Not logged in -> /account. Wrong role -> their own dashboard.
>>>>>>> e80cfb2 (Frontend is Updated)
export default function ProtectedRoute({ roles, children, signupRole }) {
  const { user } = useAuth();
  const location = useLocation();

  if (!user) {
    return (
      <Navigate
        to="/account"
        replace
        state={{ from: location.pathname, tab: signupRole ? 'register' : 'login', role: signupRole }}
      />
    );
  }
  if (roles && !roles.includes(user.role)) {
    return <Navigate to={homePathFor(user)} replace />;
  }
  return children;
}
