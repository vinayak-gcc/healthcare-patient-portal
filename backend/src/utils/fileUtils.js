const fs = require('fs-extra');
const path = require('path');
const logger = require('./logger');

const fileUtils = {
  /**
   * Ensure uploads directory exists
   */
  ensureUploadDir: () => {
    const uploadsDir = path.join(__dirname, '../../uploads');
    fs.ensureDirSync(uploadsDir);
    return uploadsDir;
  },

  /**
   * Get file information
   * @param {string} filepath - Path to the file
   * @returns {Object} File information
   */
  getFileInfo: async (filepath) => {
    try {
      const stats = await fs.stat(filepath);
      const filename = path.basename(filepath);
      const extension = path.extname(filepath);
      
      return {
        filename,
        extension,
        size: stats.size,
        created: stats.birthtime,
        modified: stats.mtime,
        exists: true
      };
    } catch (error) {
      logger.error('Error getting file info:', error);
      return {
        exists: false,
        error: error.message
      };
    }
  },

  /**
   * Delete a file safely
   * @param {string} filepath - Path to the file to delete
   * @returns {boolean} Success status
   */
  deleteFile: async (filepath) => {
    try {
      if (await fs.pathExists(filepath)) {
        await fs.remove(filepath);
        logger.info(`File deleted successfully: ${filepath}`);
        return true;
      } else {
        logger.warn(`File not found for deletion: ${filepath}`);
        return false;
      }
    } catch (error) {
      logger.error('Error deleting file:', error);
      throw error;
    }
  },

  /**
   * Validate file type by reading file header
   * @param {string} filepath - Path to the file
   * @returns {boolean} Is valid PDF
   */
  validatePDFFile: async (filepath) => {
    try {
      const buffer = await fs.readFile(filepath, { start: 0, end: 4 });
      const header = buffer.toString();
      
      // PDF files start with %PDF
      return header === '%PDF';
    } catch (error) {
      logger.error('Error validating PDF file:', error);
      return false;
    }
  },

  /**
   * Get directory size and file count
   * @param {string} dirPath - Directory path
   * @returns {Object} Directory statistics
   */
  getDirectoryStats: async (dirPath) => {
    try {
      const files = await fs.readdir(dirPath);
      let totalSize = 0;
      let fileCount = 0;

      for (const file of files) {
        const filePath = path.join(dirPath, file);
        const stats = await fs.stat(filePath);
        
        if (stats.isFile()) {
          totalSize += stats.size;
          fileCount++;
        }
      }

      return {
        fileCount,
        totalSize,
        totalSizeMB: (totalSize / (1024 * 1024)).toFixed(2)
      };
    } catch (error) {
      logger.error('Error getting directory stats:', error);
      return {
        fileCount: 0,
        totalSize: 0,
        totalSizeMB: '0.00',
        error: error.message
      };
    }
  },

  /**
   * Clean up orphaned files (files not in database)
   * @param {Array} dbFiles - Array of file paths from database
   * @param {string} uploadsDir - Upload directory path
   * @returns {Object} Cleanup results
   */
  cleanupOrphanedFiles: async (dbFiles, uploadsDir) => {
    try {
      const physicalFiles = await fs.readdir(uploadsDir);
      const dbFilenames = dbFiles.map(file => path.basename(file.filepath));
      
      const orphanedFiles = physicalFiles.filter(file => 
        !dbFilenames.includes(file) && file !== '.gitkeep'
      );

      let deletedCount = 0;
      let deletedSize = 0;

      for (const file of orphanedFiles) {
        const filePath = path.join(uploadsDir, file);
        const stats = await fs.stat(filePath);
        
        await fs.remove(filePath);
        deletedCount++;
        deletedSize += stats.size;
        
        logger.info(`Orphaned file deleted: ${file}`);
      }

      return {
        success: true,
        deletedCount,
        deletedSize,
        deletedSizeMB: (deletedSize / (1024 * 1024)).toFixed(2)
      };
    } catch (error) {
      logger.error('Error cleaning up orphaned files:', error);
      return {
        success: false,
        error: error.message
      };
    }
  },

  /**
   * Format file size in human readable format
   * @param {number} bytes - File size in bytes
   * @returns {string} Formatted size
   */
  formatFileSize: (bytes) => {
    if (bytes === 0) return '0 Bytes';
    
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }
};

module.exports = fileUtils;