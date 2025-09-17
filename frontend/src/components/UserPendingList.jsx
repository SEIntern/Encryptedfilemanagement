import { useEffect, useState } from 'react';
import { useAdminStore } from '../store/useAdminStore';
import toast from 'react-hot-toast';

const UserPendingList = () => {
  const { users, getAllUsers, updateUserStatus } = useAdminStore();
  const [selectedManagers, setSelectedManagers] = useState({});

  useEffect(() => {
    getAllUsers();
  }, [getAllUsers]);

  const handleManagerChange = (userId, managerEmail) => {
    setSelectedManagers(prev => ({ ...prev, [userId]: managerEmail }));
  };

  const handleStatusUpdate = async (id, action) => {
    const managerEmail = selectedManagers[id];
    if (action === 'approve' && !managerEmail) {
      toast.error('Please select a manager.');
      return;
    }
    await updateUserStatus(id, action, managerEmail);
  };

  const pendingUsers = users.filter(user => user.status === "pending");
  const managers = users.filter(user => user.role === 'manager');

  return (
    <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-2xl w-full mt-8 border border-white/20">
      <h2 className="text-2xl font-bold mb-4 text-white">Pending User Requests</h2>
      {pendingUsers.length === 0 ? (
        <p className="text-white">No pending user requests found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-gray-700 rounded-lg overflow-hidden">
            <thead>
              <tr className="bg-gray-600 text-white">
                <th className="py-2 px-4 text-left">Email</th>
                <th className="py-2 px-4 text-left">Status</th>
                <th className="py-2 px-4 text-left">Assign Manager</th>
                <th className="py-2 px-4 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {pendingUsers.map((user) => (
                <tr key={user._id} className="border-b border-gray-600 text-white">
                  <td className="py-2 px-4">{user.email}</td>
                  <td className="py-2 px-4">{user.status}</td>
                  <td className="py-2 px-4">
                    <select
                      value={selectedManagers[user._id] || ''}
                      onChange={(e) => handleManagerChange(user._id, e.target.value)}
                      className="w-full px-4 py-2 rounded-lg border border-gray-600 bg-gray-800 focus:ring-2 focus:ring-blue-400 focus:outline-none text-white"
                      required
                    >
                      <option value="" disabled>Select a manager</option>
                      {managers.map(manager => (
                        <option key={manager._id} value={manager.email}>
                          {manager.email}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="py-2 px-4">
                    <button
                      onClick={() => handleStatusUpdate(user._id, "approve")}
                      className="bg-green-500 hover:bg-green-600 text-white font-bold py-1 px-3 rounded mr-2"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => handleStatusUpdate(user._id, "reject")}
                      className="bg-red-500 hover:bg-red-600 text-white font-bold py-1 px-3 rounded"
                    >
                      Reject
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default UserPendingList;
