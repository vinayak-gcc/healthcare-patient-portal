import React, { useState } from 'react';
import { Download, Trash2, FileText, Calendar, HardDrive } from 'lucide-react';
import toast from 'react-hot-toast';
import { downloadDocument, deleteDocument, handleApiError } from '../services/api';

const FileItem = ({ document, onDeleteSuccess }) => {
  const [downloading, setDownloading] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const handleDownload = async () => {
    setDownloading(true);
    
    try {
      await downloadDocument(document.id, document.filename);
      toast.success('Download started');
    } catch (error) {
      const errorMessage = handleApiError(error);
      toast.error(`Download failed: ${errorMessage}`);
    } finally {
      setDownloading(false);
    }
  };

  const handleDeleteConfirm = () => {
    setShowDeleteConfirm(true);
  };

  const handleDeleteCancel = () => {
    setShowDeleteConfirm(false);
  };

  const handleDelete = async () => {
    setDeleting(true);
    
    try {
      await deleteDocument(document.id);
      toast.success('Document deleted successfully');
      
      // Call success callback
      if (onDeleteSuccess) {
        onDeleteSuccess(document.id);
      }
    } catch (error) {
      const errorMessage = handleApiError(error);
      toast.error(`Delete failed: ${errorMessage}`);
    } finally {
      setDeleting(false);
      setShowDeleteConfirm(false);
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="file-item">
      <div className="file-item-header">
        <div className="file-icon">
          <FileText size={24} />
        </div>
        <div className="file-info">
          <h3 className="file-name" title={document.filename}>
            {document.filename}
          </h3>
          <div className="file-meta">
            <span className="file-size">
              <HardDrive size={14} />
              {formatFileSize(document.filesize)}
            </span>
            <span className="file-date">
              <Calendar size={14} />
              {formatDate(document.uploaded_at)}
            </span>
          </div>
        </div>
      </div>

      <div className="file-item-actions">
        <button
          className={`action-btn download-btn ${downloading ? 'loading' : ''}`}
          onClick={handleDownload}
          disabled={downloading || deleting}
          title="Download document"
        >
          {downloading ? (
            <div className="spinner-small" />
          ) : (
            <Download size={18} />
          )}
        </button>

        <button
          className={`action-btn delete-btn ${deleting ? 'loading' : ''}`}
          onClick={handleDeleteConfirm}
          disabled={downloading || deleting}
          title="Delete document"
        >
          {deleting ? (
            <div className="spinner-small" />
          ) : (
            <Trash2 size={18} />
          )}
        </button>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="delete-modal-overlay">
          <div className="delete-modal">
            <div className="delete-modal-header">
              <h3>Confirm Delete</h3>
            </div>
            <div className="delete-modal-body">
              <p>Are you sure you want to delete this document?</p>
              <p className="file-name-confirm">
                <strong>{document.filename}</strong>
              </p>
              <p className="delete-warning">
                This action cannot be undone.
              </p>
            </div>
            <div className="delete-modal-actions">
              <button
                className="btn btn-cancel"
                onClick={handleDeleteCancel}
                disabled={deleting}
              >
                Cancel
              </button>
              <button
                className={`btn btn-delete ${deleting ? 'loading' : ''}`}
                onClick={handleDelete}
                disabled={deleting}
              >
                {deleting ? (
                  <>
                    <div className="spinner-small" />
                    Deleting...
                  </>
                ) : (
                  'Delete'
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FileItem;