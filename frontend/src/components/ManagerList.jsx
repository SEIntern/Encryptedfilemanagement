import { useEffect } from 'react';
import { useAdminStore } from '../store/useAdminStore';

const ManagerList = () => {
  const { users, getAllUsers, isFetchingUsers } = useAdminStore();

  useEffect(() => {
    getAllUsers();
  }, [getAllUsers]);

  const managers = users.filter(user => user.role === 'manager');

  return (
    <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-2xl w-full mt-8 border border-white/20 text-white">
      <h2 className="text-2xl font-bold mb-4">Manager List</h2>
      {isFetchingUsers ? (
        <p>Loading managers...</p>
      ) : managers.length === 0 ? (
        <p>No managers found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-gray-700 rounded-lg overflow-hidden">
            <thead>
              <tr className="bg-gray-600 text-white">
                <th className="py-2 px-4 text-left">Email</th>
                <th className="py-2 px-4 text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              {managers.map((manager) => (
                <tr key={manager._id} className="border-b border-gray-600 text-white">
                  <td className="py-2 px-4">{manager.email}</td>
                  <td className="py-2 px-4">{manager.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ManagerList;
