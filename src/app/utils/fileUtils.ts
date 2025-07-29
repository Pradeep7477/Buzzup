// src/utils/fileUtils.ts

/**
 * Converts a File object to a base64 encoded string
 * @param file - The File object to convert
 * @returns Promise that resolves with base64 string
 */
export const convertImageToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = () => {
      // The result attribute contains the data as base64 encoded string
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Failed to read file as base64'));
      }
    };
    
    reader.onerror = (error) => {
      reject(error);
    };
    
    // Read the file as a Data URL (base64 encoded)
    reader.readAsDataURL(file);
  });
};

/**
 * Converts a base64 string to a File object
 * @param base64 - Base64 encoded string
 * @param filename - Name for the output file
 * @param mimeType - MIME type for the file
 * @returns File object
 */
export const base64ToFile = (base64: string, filename: string, mimeType: string): File => {
  const byteString = atob(base64.split(',')[1]);
  const ab = new ArrayBuffer(byteString.length);
  const ia = new Uint8Array(ab);
  
  for (let i = 0; i < byteString.length; i++) {
    ia[i] = byteString.charCodeAt(i);
  }
  
  return new File([ab], filename, { type: mimeType });
};

/**
 * Extracts MIME type from base64 string
 * @param base64 - Base64 encoded string
 * @returns MIME type string
 */
export const getMimeTypeFromBase64 = (base64: string): string => {
  const match = base64.match(/^data:(.*?);base64,/);
  return match ? match[1] : 'application/octet-stream';
};

/**
 * Checks if a string is a base64 encoded data URL
 * @param str - String to check
 * @returns true if base64 data URL, false otherwise
 */
export const isBase64DataUrl = (str: string): boolean => {
  return /^data:([a-z]+\/[a-z0-9-+.]+(;[a-z-]+=[a-z0-9-]+)?)?(;base64)?,([a-z0-9!$&',()*+;=\-._~:@\/?%\s]*)$/i.test(str);
};