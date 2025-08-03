// File validation utilities

const MAX_FILE_SIZE = parseInt(process.env.REACT_APP_MAX_FILE_SIZE) || 10 * 1024 * 1024; // 10MB
const ALLOWED_TYPES = ['application/pdf'];
const ALLOWED_EXTENSIONS = ['.pdf'];

export const validateFile = (file) => {
  const validation = {
    isValid: true,
    error: null
  };

  // Check if file exists
  if (!file) {
    validation.isValid = false;
    validation.error = 'No file selected';
    return validation;
  }

  // Check file size
  if (file.size > MAX_FILE_SIZE) {
    validation.isValid = false;
    validation.error = `File size must be less than ${MAX_FILE_SIZE / (1024 * 1024)}MB`;
    return validation;
  }

  // Check file type by MIME type
  if (!ALLOWED_TYPES.includes(file.type)) {
    validation.isValid = false;
    validation.error = 'Only PDF files are allowed';
    return validation;
  }

  // Check file extension
  const fileName = file.name.toLowerCase();
  const hasValidExtension = ALLOWED_EXTENSIONS.some(ext => 
    fileName.endsWith(ext)
  );

  if (!hasValidExtension) {
    validation.isValid = false;
    validation.error = 'Only PDF files are allowed';
    return validation;
  }

  // Check filename length
  if (file.name.length > 255) {
    validation.isValid = false;
    validation.error = 'Filename is too long (max 255 characters)';
    return validation;
  }

  // Check for dangerous characters in filename
const dangerousChars = new RegExp(`[<>:"/\\\\|?*\\u0000-\\u001F]`);
  if (dangerousChars.test(file.name)) {
    validation.isValid = false;
    validation.error = 'Filename contains invalid characters';
    return validation;
  }

  // Check if filename is empty or just whitespace
  if (!file.name.trim()) {
    validation.isValid = false;
    validation.error = 'Filename cannot be empty';
    return validation;
  }

  return validation;
};

export const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

export const getFileExtension = (filename) => {
  return filename.slice((filename.lastIndexOf('.') - 1 >>> 0) + 2);
};

export const isValidPDFFile = (file) => {
  return file.type === 'application/pdf' && 
         file.name.toLowerCase().endsWith('.pdf');
};

// File type detection by file header (magic numbers)
export const detectFileType = async (file) => {
  return new Promise((resolve) => {
    const reader = new FileReader();
    
    reader.onload = function(e) {
      const arr = new Uint8Array(e.target.result);
      let header = '';
      
      for (let i = 0; i < Math.min(arr.length, 4); i++) {
        header += String.fromCharCode(arr[i]);
      }
      
      // PDF files start with %PDF
      if (header === '%PDF') {
        resolve('application/pdf');
      } else {
        resolve('unknown');
      }
    };
    
    reader.onerror = function() {
      resolve('unknown');
    };
    
    // Read only the first 4 bytes for file type detection
    reader.readAsArrayBuffer(file.slice(0, 4));
  });
};

export const validateFileAdvanced = async (file) => {
  const basicValidation = validateFile(file);
  
  if (!basicValidation.isValid) {
    return basicValidation;
  }

  // Additional validation by reading file header
  try {
    const detectedType = await detectFileType(file);
    
    if (detectedType !== 'application/pdf') {
      return {
        isValid: false,
        error: 'File is not a valid PDF document'
      };
    }
  } catch (error) {
    console.warn('Could not perform advanced file validation:', error);
    // Fall back to basic validation if advanced validation fails
  }

  return basicValidation;
};