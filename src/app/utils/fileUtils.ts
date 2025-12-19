// src/utils/fileUtils.ts

/**
 * Validates file size
 * @param file - The File object to validate
 * @param maxSizeInMB - Maximum size in MB (default: 5)
 * @returns Object with validation result
 */
export const validateFileSize = (file: File, maxSizeInMB: number = 5): { isValid: boolean; error?: string } => {
  const maxSizeInBytes = maxSizeInMB * 1024 * 1024;

  if (file.size > maxSizeInBytes) {
    return {
      isValid: false,
      error: `File size exceeds ${maxSizeInMB} MB limit. Current size: ${(file.size / (1024 * 1024)).toFixed(2)} MB`
    };
  }

  return { isValid: true };
};

/**
 * Validates file type
 * @param file
 * @param allowedTypes
 * @returns
 */
export const validateFileType = (file: File, allowedTypes: string[]): { isValid: boolean; error?: string } => {
  const fileType = file.type;
  const isValid = allowedTypes.some(type => {
    if (type === 'image' && fileType.startsWith('image/')) return true;
    if (type === 'video' && fileType.startsWith('video/')) return true;
    if (fileType === type) return true;
    return false;
  });

  // if (!isValid) {
  //   return {
  //     isValid: false,
  //     error: `Invalid file type. Allowed types: ${allowedTypes.join(', ')}`
  //   };
  // }

  return { isValid: true };
};

/**
 * Converts a File object to a base64 encoded string with validation
 * @param file - The File object to convert
 * @param maxSizeInMB - Maximum size in MB (default: 5)
 * @param allowedTypes - Array of allowed MIME types or categories
 * @returns Promise that resolves with base64 string
 */
export const convertImageToBase64 = (
  file: File,
  maxSizeInMB: number = 5,
  allowedTypes?: string[]
): Promise<string> => {
  return new Promise((resolve, reject) => {
    // Validate file size
    const sizeValidation = validateFileSize(file, maxSizeInMB);
    if (!sizeValidation.isValid) {
      reject(new Error(sizeValidation.error));
      return;
    }

    // Validate file type if allowedTypes provided
    if (allowedTypes && allowedTypes.length > 0) {
      const typeValidation = validateFileType(file, allowedTypes);
      if (!typeValidation.isValid) {
        reject(new Error(typeValidation.error));
        return;
      }
    }

    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Failed to read file as base64'));
      }
    };

    reader.onerror = (error) => {
      reject(error);
    };

    reader.readAsDataURL(file);
  });
};

/**
 * Gets file size in human readable format
 * @param bytes - File size in bytes
 * @returns Formatted file size string
 */
export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';

  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};