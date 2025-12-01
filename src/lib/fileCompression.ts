import imageCompression from 'browser-image-compression';

export const compressImage = async (file: File): Promise<File> => {
  const options = {
    maxSizeMB: 1,
    maxWidthOrHeight: 1920,
    useWebWorker: true,
  };

  try {
    const compressedFile = await imageCompression(file, options);
    return compressedFile;
  } catch (error) {
    console.error('Error compressing image:', error);
    return file;
  }
};

export const compressVideo = async (file: File): Promise<File> => {
  // For video, we'll just return the file as browser compression is limited
  // In production, you'd want server-side compression
  return file;
};

export const compressPDF = async (file: File): Promise<File> => {
  // PDF compression would require server-side processing
  // For now, we'll return the original file
  return file;
};