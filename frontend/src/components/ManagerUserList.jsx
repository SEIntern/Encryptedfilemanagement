import { useEffect, useState } from "react";
import { useManagerStore } from "../store/useManagerStore";
import UserFetchFile from "./UserFetchFile";

const ManagerUserList = () => {
  const { users, getAssignedUsers, isFetchingUsers } = useManagerStore();
  const [showUserFilesModal, setShowUserFilesModal] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState(null);

  useEffect(() => {
    getAssignedUsers();
  }, [getAssignedUsers]);

  const handleOpenUserFiles = (userId) => {
    setSelectedUserId(userId);
    setShowUserFilesModal(true);
  };

  const handleCloseUserFilesModal = () => {
    setShowUserFilesModal(false);
    setSelectedUserId(null);
  };

  return (
    <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-2xl w-full mt-8 border border-white/20">
      <h2 className="text-2xl font-bold mb-4">Assigned Users</h2>

      {isFetchingUsers ? (
        <p>Loading users...</p>
      ) : users.length === 0 ? (
        <p>No users assigned to you.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-gray-700 rounded-lg overflow-hidden">
            <thead>
              <tr className="bg-gray-600 text-white">
                <th className="py-2 px-4 text-left">Email</th>
                <th className="py-2 px-4 text-left">Role</th>
                <th className="py-2 px-4 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr
                  key={user._id}
                  className="border-b border-gray-600 text-white"
                >
                  <td className="py-2 px-4">{user.email}</td>
                  <td className="py-2 px-4">{user.role}</td>
                  <td className="py-2 px-4">
                    <button
                      onClick={() => handleOpenUserFiles(user._id)}
                      className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-1 px-3 rounded"
                    >
                      Open Files
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showUserFilesModal && selectedUserId && (
        <UserFetchFile
          userId={selectedUserId}
          onClose={handleCloseUserFilesModal}
        />
      )}
    </div>
  );
};

export default ManagerUserList;
