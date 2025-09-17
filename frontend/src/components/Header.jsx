import { useNavigate } from 'react-router-dom';
import { useUserStore } from '../store/useUserStore';
import { useAdminStore } from '../store/useAdminStore';

const Header = () => {
  const { authUser, logout: userLogout } = useUserStore();
  const { admin, logout: adminLogout } = useAdminStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    if (authUser) {
      userLogout();
      navigate('/login');
    } else if (admin) {
      adminLogout();
      navigate('/admin/login');
    }
  };

  return (
    <header className="bg-gray-800 text-white p-4 flex justify-between items-center">
      <div>
        <h1 className="text-xl">Private Upload</h1>
      </div>
      <div>
        {authUser && (
          <div className="flex items-center">
            <p className="mr-4">{authUser.email}</p>
            <button onClick={handleLogout} className="bg-red-500 hover:bg-red-700 text-black font-bold py-2 px-4 rounded">
              Logout
            </button>
          </div>
        )}
        {admin && (
          <div className="flex items-center">
            <p className="mr-4">{admin.email}</p>
            <button onClick={handleLogout} className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded">
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
