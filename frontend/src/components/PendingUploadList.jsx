import { useEffect, useState } from "react";
import { useManagerStore } from "../store/useManagerStore";

const PendingUploadList = () => {
  const {
    pendingFiles,
    getPendingFiles,
    updateFileStatus,
    isFetchingPendingFiles,
  } = useManagerStore();

  const [actionLoading, setActionLoading] = useState({});

  useEffect(() => {
    getPendingFiles();
  }, [getPendingFiles]);

  const handleAction = async (fileId, action) => {
    try {
      setActionLoading((prev) => ({ ...prev, [fileId]: action }));
      await updateFileStatus(fileId, action);
    } finally {
      setActionLoading((prev) => {
        const updated = { ...prev };
        delete updated[fileId];
        return updated;
      });
    }
  };

  return (
    <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-2xl w-full mt-8 border border-white/20">
      <h2 className="text-2xl font-bold mb-4 text-white">Pending Upload Requests</h2>

      {isFetchingPendingFiles ? (
        <p className="text-gray-300">Loading pending uploads...</p>
      ) : pendingFiles.length === 0 ? (
        <p className="text-gray-300">No pending requests found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-gray-700 rounded-lg overflow-hidden">
            <thead>
              <tr className="bg-gray-600 text-white">
                <th className="py-2 px-4 text-left">File Name</th>
                <th className="py-2 px-4 text-left">Owner Email</th>
                <th className="py-2 px-4 text-left">Status</th>
                <th className="py-2 px-4 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {pendingFiles.map((file) => (
                <tr key={file._id} className="border-b border-gray-600 text-white">
                  <td className="py-2 px-4">{file.original_filename}</td>
                  <td className="py-2 px-4">{file.owner?.email || "N/A"}</td>
                  <td className="py-2 px-4 capitalize">{file.status}</td>
                  <td className="py-2 px-4 flex gap-2">
                    <button
                      onClick={() => handleAction(file._id, "approve")}
                      disabled={actionLoading[file._id] === "approve"}
                      className="bg-green-500 hover:bg-green-600 disabled:opacity-50 text-white font-bold py-1 px-3 rounded"
                    >
                      {actionLoading[file._id] === "approve"
                        ? "Approving..."
                        : "Approve"}
                    </button>
                    <button
                      onClick={() => handleAction(file._id, "reject")}
                      disabled={actionLoading[file._id] === "reject"}
                      className="bg-red-500 hover:bg-red-600 disabled:opacity-50 text-white font-bold py-1 px-3 rounded"
                    >
                      {actionLoading[file._id] === "reject"
                        ? "Rejecting..."
                        : "Reject"}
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

export default PendingUploadList;
