import React, { useEffect, useState } from 'react';
import { FileText, Download, Trash2 } from 'lucide-react';
import axios from 'axios';

const FileList = () => {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    fetchDocuments();
  }, []);

  const fetchDocuments = async () => {
    setLoading(true);
    try {
      const res = await axios.get('http://localhost:3001/api/documents');
      if (res.data && Array.isArray(res.data)) {
        setDocuments(res.data);
      } else {
        console.warn('Unexpected response format:', res.data);
      }
    } catch (err) {
      console.error('Error fetching documents:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = (id) => {
    window.open(`http://localhost:3001/api/documents/${id}`, '_blank');
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this document?')) return;
    try {
      setDeletingId(id);
      await axios.delete(`http://localhost:3001/api/documents/${id}`);
      setDocuments((prev) => prev.filter((doc) => doc.id !== id));
    } catch (err) {
      console.error('Error deleting document:', err);
      alert('Failed to delete document.');
    } finally {
      setDeletingId(null);
    }
  };

const formatIST = (dateString) => {
  if (!dateString) return 'N/A';
  
  // Append 'Z' to explicitly treat the string as UTC
  const date = new Date(`${dateString}Z`);
  
  // Check if the date is valid
  if (isNaN(date)) {
    return 'Invalid Date';
  }

  // Convert to IST and format
  return date.toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true, // Use 12-hour format
  });
};

  if (loading) {
    return (
      <div className="p-6 text-center text-gray-500 animate-pulse">
        Loading your documents...
      </div>
    );
  }

  if (documents.length === 0) {
    return (
      <div className="p-6 text-center text-gray-400">
        No documents uploaded yet.
      </div>
    );
  }

  return (
    <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {documents.map((doc) => (
        <div
          key={doc.id}
          className="bg-white shadow-md hover:shadow-lg transition-shadow rounded-xl border border-gray-200 p-5 flex flex-col justify-between"
        >
          <div className="flex items-center gap-3">
            <FileText className="text-blue-600 w-6 h-6" />
<div className="max-w-[200px]">
  <p className="font-semibold text-gray-800 break-words">
    {doc.filename}
  </p>

              <p className="text-xs text-gray-500 mt-1">
                Uploaded at:{' '}
                <span className="font-medium">
                  {formatIST(doc.uploaded_at)}
                </span>
              </p>
            </div>
          </div>

          <div className="mt-4 flex flex-col gap-2">
            <a
              href={`http://localhost:3001/uploads/${encodeURIComponent(doc.filename)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-center bg-blue-600 text-white px-4 py-2 text-sm rounded hover:bg-blue-700 transition"
            >
              View Document
            </a>
            <button
              onClick={() => handleDownload(doc.id)}
              className="bg-green-600 text-white flex items-center justify-center gap-2 px-4 py-2 text-sm rounded hover:bg-green-700 transition"
            >
              <Download size={16} />
              Download
            </button>
            <button
              onClick={() => handleDelete(doc.id)}
              disabled={deletingId === doc.id}
              className="bg-red-600 text-white flex items-center justify-center gap-2 px-4 py-2 text-sm rounded hover:bg-red-700 transition disabled:opacity-50"
            >
              <Trash2 size={16} />
              {deletingId === doc.id ? 'Deleting...' : 'Delete'}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FileList;