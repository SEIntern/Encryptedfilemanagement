import { useEffect } from 'react';
import { useSuperAdminStore } from '../store/useSuperAdminStore';
import toast from 'react-hot-toast';

const AdminList = () => {
  const { admins, getAdmins, updateAdminStatus } = useSuperAdminStore();

  useEffect(() => {
    getAdmins();
  }, [getAdmins]);

  const handleStatusUpdate = async (id, action) => {
    await updateAdminStatus(id, action);
  };

  return (
    <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-2xl w-full mt-8 border border-white/20">
      <h2 className="text-2xl font-bold mb-4 text-white">Admin List</h2>
      {admins.length === 0 ? (
        <p className="text-white">No admin requests found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-gray-700 rounded-lg overflow-hidden">
            <thead>
              <tr className="bg-gray-600 text-white">
                <th className="py-2 px-4 text-left">Email</th>
                <th className="py-2 px-4 text-left">Company Name</th>
                <th className="py-2 px-4 text-left">Status</th>
                <th className="py-2 px-4 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {admins.map((admin) => (
                <tr key={admin._id} className="border-b border-gray-600 text-white">
                  <td className="py-2 px-4">{admin.companyname}</td>
                  <td className="py-2 px-4">{admin.email}</td>
                  <td className="py-2 px-4">{admin.status}</td>
                  <td className="py-2 px-4">
                    {admin.status === "pending" && (
                      <>
                        <button
                          onClick={() => handleStatusUpdate(admin._id, "approve")}
                          className="bg-green-500 hover:bg-green-600 text-white font-bold py-1 px-3 rounded mr-2"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => handleStatusUpdate(admin._id, "reject")}
                          className="bg-red-500 hover:bg-red-600 text-white font-bold py-1 px-3 rounded"
                        >
                          Reject
                        </button>
                      </>
                    )}
                    {admin.status === "approved" && (
                      <span className="text-green-400">Approved</span>
                    )}
                    {admin.status === "rejected" && (
                      <span className="text-red-400">Rejected</span>
                    )}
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

export default AdminList;
