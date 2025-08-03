import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, FileText, X, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import { uploadDocument, handleApiError } from '../services/api';
import { validateFile } from '../utils/fileValidation';

const FileUpload = ({ onUploadSuccess }) => {
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [selectedFile, setSelectedFile] = useState(null);

  const onDrop = useCallback((acceptedFiles, rejectedFiles) => {
    if (rejectedFiles.length > 0) {
      const rejection = rejectedFiles[0];
      if (rejection.errors.some(error => error.code === 'file-invalid-type')) {
        toast.error('Only PDF files are allowed');
      } else if (rejection.errors.some(error => error.code === 'file-too-large')) {
        toast.error('File size must be less than 10MB');
      } else {
        toast.error('Invalid file selected');
      }
      return;
    }

    if (acceptedFiles.length > 0) {
      const file = acceptedFiles[0];
      const validation = validateFile(file);
      if (!validation.isValid) {
        toast.error(validation.error);
        return;
      }
      setSelectedFile(file);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1,
    maxSize: parseInt(process.env.REACT_APP_MAX_FILE_SIZE) || 10 * 1024 * 1024,
    disabled: uploading
  });

  const handleUpload = async () => {
    if (!selectedFile) return;
    setUploading(true);
    setUploadProgress(0);
    try {
      const response = await uploadDocument(selectedFile, (progress) => {
        setUploadProgress(progress);
      });
      toast.success('File uploaded successfully!');
      if (onUploadSuccess) onUploadSuccess(response.data.data);
      setSelectedFile(null);
      setUploadProgress(0);
    } catch (error) {
      toast.error(handleApiError(error));
    } finally {
      setUploading(false);
    }
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
    setUploadProgress(0);
  };

  return (
    <div className="max-w-xl mx-auto mt-6 p-6 bg-white shadow-md rounded-xl">
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-gray-800">Upload Medical Document</h2>
        <p className="text-sm text-gray-500">PDF only, max 10MB</p>
      </div>

      {!selectedFile ? (
        <div
          {...getRootProps()}
          className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition ${
            isDragActive ? 'border-blue-500 bg-blue-50' : 'border-gray-300'
          } ${uploading ? 'opacity-50 pointer-events-none' : ''}`}
        >
          <input {...getInputProps()} />
          <div className="flex flex-col items-center gap-2 text-gray-600">
            <Upload className="w-10 h-10 text-blue-500" />
            {isDragActive ? (
              <p className="text-sm font-medium text-blue-600">Drop the PDF file here...</p>
            ) : (
              <>
                <p className="text-sm">
                  Drag & drop a PDF file here, or{' '}
                  <span className="text-blue-600 font-medium underline">click to browse</span>
                </p>
                <p className="text-xs text-gray-400">Only PDF files up to 10MB are supported</p>
              </>
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between border rounded-md p-4 bg-gray-50">
            <div className="flex items-center gap-3">
              <FileText className="text-blue-500" size={24} />
              <div>
                <p className="text-sm font-medium text-gray-800">{selectedFile.name}</p>
                <p className="text-xs text-gray-500">
                  {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
                </p>
              </div>
            </div>
            {!uploading && (
              <button
                className="text-gray-400 hover:text-red-500 transition"
                onClick={handleRemoveFile}
              >
                <X size={20} />
              </button>
            )}
          </div>

          {uploading && (
            <div className="w-full">
              <div className="w-full bg-gray-200 h-3 rounded-full overflow-hidden">
                <div
                  className="h-full bg-blue-500 transition-all"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
              <p className="text-xs text-gray-500 mt-1 text-right">{uploadProgress}%</p>
            </div>
          )}

          <div>
            <button
              onClick={handleUpload}
              disabled={uploading}
              className={`w-full flex items-center justify-center gap-2 px-4 py-2 rounded-md text-white font-medium transition ${
                uploading ? 'bg-blue-300 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
              }`}
            >
              {uploading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-white" />
                  Uploading...
                </>
              ) : (
                <>
                  <CheckCircle size={18} />
                  Upload Document
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default FileUpload;
