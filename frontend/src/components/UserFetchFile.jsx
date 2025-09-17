import { useEffect, useState } from "react";
import { useManagerStore } from "../store/useManagerStore";
import { useUserStore } from "../store/useUserStore";
import FileDownloadModal from "./FileDownloadModal";

const UserFetchFile = ({ userId, onClose }) => {
  const { token } = useUserStore();
  const [showDownloadModal, setShowDownloadModal] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);

  const { files, getSpecificUserFiles, isFetchingFiles } = useManagerStore();

  useEffect(() => {
    if (userId) {
      getSpecificUserFiles(userId);
    }
  }, [userId, getSpecificUserFiles]);

  const handleOpen = (file) => {
    setSelectedFile(file);
    setShowDownloadModal(true);
  };

  const handleCloseModal = () => {
    setShowDownloadModal(false);
    setSelectedFile(null);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "approved":
        return "text-green-400 bg-green-900/30";
      case "pending":
        return "text-yellow-400 bg-yellow-900/30";
      case "rejected":
        return "text-red-400 bg-red-900/30";
      default:
        return "text-gray-400 bg-gray-700/40";
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-gray-900 text-gray-200 p-6 rounded-2xl shadow-2xl w-[800px] max-w-full relative border border-gray-700">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-400 hover:text-gray-200 transition text-2xl"
        >
          ×
        </button>

        {/* Header */}
        <h2 className="text-2xl font-bold mb-6 text-blue-400">
          📂 Files for User:{" "}
          <span className="text-gray-300 font-normal">{userId}</span>
        </h2>

        {/* Content */}
        {isFetchingFiles ? (
          <p className="text-gray-400 animate-pulse">Loading files...</p>
        ) : files.length === 0 ? (
          <p className="text-gray-400">No files found for this user.</p>
        ) : (
          <div className="overflow-y-auto max-h-[60vh] pr-2">
            <ul className="space-y-3">
              {files.map((file) => (
                <li
                  key={file._id}
                  className="flex justify-between items-center p-4 bg-gray-800 rounded-xl shadow border border-gray-700 hover:bg-gray-750 transition"
                >
                  <div className="flex flex-col">
                    <span className="font-medium text-gray-100">
                      {file.original_filename}
                    </span>
                    <span
                      className={`mt-1 text-xs px-2 py-0.5 rounded-lg w-fit ${getStatusColor(
                        file.status
                      )}`}
                    >
                      {file.status.toUpperCase()}
                    </span>
                  </div>
                  <button
                    onClick={() => handleOpen(file)}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-1 px-4 rounded-lg shadow transition"
                  >
                    Open
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* File Download Modal */}
        {showDownloadModal && selectedFile && (
          <FileDownloadModal
            file={selectedFile}
            token={token}
            onClose={handleCloseModal}
          />
        )}
      </div>
    </div>
  );
};

export default UserFetchFile;
