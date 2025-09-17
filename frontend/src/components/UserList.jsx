import { useEffect, useState } from 'react'; // Import useState
import { useAdminStore } from '../store/useAdminStore';

const UserList = () => {
  const { users, getAllUsers, isFetchingUsers } = useAdminStore();
  const [selectedManagerEmail, setSelectedManagerEmail] = useState(''); // New state for selected manager

  useEffect(() => {
    getAllUsers();
  }, [getAllUsers]);

  // Filter managers from the overall users list
  const managers = users.filter(user => user.role === 'manager');

  // Filter users based on selected manager email
  const filteredUsers = selectedManagerEmail
    ? users.filter(user => user.managerEmail === selectedManagerEmail)
    : users.filter(user => user.role !== 'admin' && user.role !== 'manager'); // Show all non-admin/manager users if no manager is selected

  return (
    <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-2xl w-full mt-8 border border-white/20">
      <h2 className="text-2xl font-bold mb-4">Users</h2>

      {/* Manager Filter Dropdown */}
      <div className="mb-4">
        <label htmlFor="manager-select" className="block text-sm font-medium text-gray-200 mb-1">
          Filter by Manager:
        </label>
        <select
          id="manager-select"
          value={selectedManagerEmail}
          onChange={(e) => setSelectedManagerEmail(e.target.value)}
          className="w-full px-4 py-2 rounded-lg border border-gray-600 bg-gray-800 focus:ring-2 focus:ring-blue-400 focus:outline-none text-white"
        >
          <option value="">All Users</option> {/* Option to show all users */}
          {managers.map(manager => (
            <option key={manager._id} value={manager.email}>
              {manager.email}
            </option>
          ))}
        </select>
      </div>

      {isFetchingUsers ? (
        <p>Loading users...</p>
      ) : filteredUsers.length === 0 ? (
        <p>No users found for the selected criteria.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-gray-700 rounded-lg overflow-hidden">
            <thead>
              <tr className="bg-gray-600 text-white">
                <th className="py-2 px-4 text-left">Email</th>
                <th className="py-2 px-4 text-left">Role</th>
                <th className="py-2 px-4 text-left">Manager Email</th> {/* New column */}
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user._id} className="border-b border-gray-600 text-white">
                  <td className="py-2 px-4">{user.email}</td>
                  <td className="py-2 px-4">{user.role}</td>
                  <td className="py-2 px-4">{user.managerEmail || 'N/A'}</td> {/* Display manager email */}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default UserList;
