import { useEffect, useState } from 'react';
import { useFileStore } from '../store/useFileStore';
import { useUserStore } from '../store/useUserStore';
import FileDownloadModal from './FileDownloadModal';

const FileList = () => {
  const { files, getUserFiles, deleteFile, isFetching } = useFileStore();
  const { token } = useUserStore();
  const [showDownloadModal, setShowDownloadModal] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);

  useEffect(() => {
    getUserFiles();
  }, [getUserFiles]);

  const handleDelete = async (fileId) => {
    await deleteFile(fileId);
  };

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
      case 'approved':
        return 'text-green-500';
      case 'pending':
        return 'text-yellow-500';
      case 'rejected':
        return 'text-red-500';
      default:
        return 'text-gray-400';
    }
  };

  return (
    <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-2xl w-full mt-8 border border-white/20">
      <h2 className="text-2xl font-bold mb-4">Your Files</h2>
      {isFetching ? (
        <p>Loading files...</p>
      ) : (
        <ul>
          {files.map((file) => (
            <li key={file._id} className="flex justify-between items-center p-2 border-b border-gray-600">
              <div className="flex items-center">
                <span className="mr-4">
                  {file.original_filename}
                </span>
                <span className={`text-sm font-semibold ${getStatusColor(file.status)}`}>
                  ({file.status})
                </span>
              </div>
              <div className="flex items-center">
                <button
                  onClick={() => handleOpen(file)}
                  className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-1 px-3 rounded mr-2"
                >
                  Open
                </button>
                <button
                  onClick={() => handleDelete(file._id)}
                  className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-3 rounded"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {showDownloadModal && selectedFile && (
        <FileDownloadModal
          file={selectedFile}
          token={token}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
};

export default FileList;
