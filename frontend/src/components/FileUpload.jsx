import { useRef } from 'react';
import { useFileStore } from '../store/useFileStore';

const FileUpload = () => {
  const fileRef = useRef();
  const { uploadFile, isUploading } = useFileStore();

  const handleUpload = async (e) => {
    e.preventDefault();
    const file = fileRef.current.files[0];
    if (!file) return;

    await uploadFile(file);
    fileRef.current.value = null;
  };

  return (
    <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-2xl w-full max-w-md border border-white/20">
      <h2 className="text-2xl font-bold mb-4">Upload Encrypted File</h2>
      <form onSubmit={handleUpload}>
        <input type="file" ref={fileRef} className="mb-6 w-full border border-gray-300 rounded-lg p-2" required />
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition"
          disabled={isUploading}
        >
          {isUploading ? 'Uploading...' : 'Upload'}
        </button>
      </form>
    </div>
  );
};

export default FileUpload;
