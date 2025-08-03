import React, { useState, useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import Header from './components/Header';
import FileUpload from './components/FileUpload';
import FileList from './components/FileList';
import { getDocuments } from './services/api';

function App() {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchDocuments();
  }, []);

  const fetchDocuments = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await getDocuments();
      const docs = response?.data?.data;
      setDocuments(Array.isArray(docs) ? docs : []);
    } catch (err) {
      setError('Failed to fetch documents');
    } finally {
      setLoading(false);
    }
  };

  const handleUploadSuccess = (newDoc) => {
    setDocuments((prev) => [newDoc, ...prev]);
  };

  const handleDeleteSuccess = (id) => {
    setDocuments((prev) => prev.filter((doc) => doc.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <Header />
      <main className="py-8 px-4 max-w-5xl mx-auto">
        <FileUpload onUploadSuccess={handleUploadSuccess} />
        <div className="mt-10 w-full flex justify-between items-center">
          <h2 className="text-2xl text-center w-full  flex items-center justify-center font-semibold">Your Documents</h2>
        </div>

        {error && (
          <div className="text-red-500 mt-4">
            {error} <button onClick={fetchDocuments} className="underline">Retry</button>
          </div>
        )}

        <FileList documents={documents} loading={loading} onDeleteSuccess={handleDeleteSuccess} />
      </main>

      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#fff',
            color: '#333',
            border: '1px solid #ddd',
            borderRadius: '8px'
          },
        }}
      />
    </div>
  );
}

export default App;
