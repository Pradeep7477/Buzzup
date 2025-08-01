'use client'
import React, { useCallback, useState, useEffect } from 'react';
import { useDropzone } from 'react-dropzone';
import { BsPatchPlus, BsX } from 'react-icons/bs';

// Configurable dimensions
const LOGO_DIMENSIONS = { width: 640, height: 454 };
const BACKGROUND_DIMENSIONS = { width: 1920, height: 1280 };
const GALLERY_DIMENSIONS = { width: 1920, height: 1280 };

// Configurable file sizes
const LOGO_MAX_SIZE = 2 * 640 * 454; // 2MB
const BACKGROUND_MAX_SIZE = 5 * 1920 * 1280; // 5MB
const GALLERY_MAX_SIZE = 5 * 1920 * 1280; // 5MB
const GALLERY_MAX_COUNT = 10;

type ImageUploadProps = {
  initialLogo?: string;
  initialBackground?: string;
  initialGallery?: string[];
  onLogoUpload?: (file: string) => void;
  onBackgroundUpload?: (file: string) => void;
  onGalleryUpload?: (files: string[]) => void;
};

export default function ImageUpload({ 
  initialLogo, 
  initialBackground,
  initialGallery,
  onLogoUpload, 
  onBackgroundUpload,
  onGalleryUpload 
}: ImageUploadProps) {
  const [logo, setLogo] = useState<string | null>(null);
  const [backgroundImage, setBackgroundImage] = useState<string | null>(null);
  const [galleryImages, setGalleryImages] = useState<string[]>([]);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  // Initialize with props
  useEffect(() => {
    if (initialLogo) setLogo(initialLogo);
    if (initialBackground) setBackgroundImage(initialBackground);
    if (initialGallery) setGalleryImages(initialGallery);
  }, [initialLogo, initialBackground, initialGallery]);

  // Validate image dimensions
  const validateImageDimensions = async (file: File, requiredWidth: number, requiredHeight: number): Promise<boolean> => {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        const isValid = img.naturalWidth === requiredWidth && img.naturalHeight === requiredHeight;
        URL.revokeObjectURL(img.src);
        resolve(isValid);
      };
      img.src = URL.createObjectURL(file);
    });
  };

  // Logo upload (single file)
  const { getRootProps: getLogoRootProps, getInputProps: getLogoInputProps } = useDropzone({
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png']
    },
    maxFiles: 1,
    maxSize: LOGO_MAX_SIZE,
    onDrop: useCallback(async (acceptedFiles: File[]) => {
      setErrors(prev => ({ ...prev, logo: '' }));
      
      const file = acceptedFiles[0];
      
      // Validate dimensions
      const isValidDimensions = await validateImageDimensions(file, LOGO_DIMENSIONS.width, LOGO_DIMENSIONS.height);
      if (!isValidDimensions) {
        setErrors(prev => ({ 
          ...prev, 
          logo: `Logo must be exactly ${LOGO_DIMENSIONS.width}x${LOGO_DIMENSIONS.height} pixels` 
        }));
        return;
      }

      const reader = new FileReader();
      reader.onload = () => {
        const dataUrl = reader.result as string;
        setLogo(dataUrl);
        onLogoUpload?.(dataUrl);
      };
      reader.readAsDataURL(file);
    }, [onLogoUpload])
  });

  // Background image upload (single file)
  const { getRootProps: getBackgroundRootProps, getInputProps: getBackgroundInputProps } = useDropzone({
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png']
    },
    maxFiles: 1,
    maxSize: BACKGROUND_MAX_SIZE,
    onDrop: useCallback(async (acceptedFiles: File[]) => {
      setErrors(prev => ({ ...prev, background: '' }));
      
      const file = acceptedFiles[0];
      
      // Validate dimensions
      const isValidDimensions = await validateImageDimensions(file, BACKGROUND_DIMENSIONS.width, BACKGROUND_DIMENSIONS.height);
      if (!isValidDimensions) {
        setErrors(prev => ({ 
          ...prev, 
          background: `Background must be exactly ${BACKGROUND_DIMENSIONS.width}x${BACKGROUND_DIMENSIONS.height} pixels` 
        }));
        return;
      }

      const reader = new FileReader();
      reader.onload = () => {
        const dataUrl = reader.result as string;
        setBackgroundImage(dataUrl);
        onBackgroundUpload?.(dataUrl);
      };
      reader.readAsDataURL(file);
    }, [onBackgroundUpload])
  });

  // Gallery files upload
  const { getRootProps: getGalleryRootProps, getInputProps: getGalleryInputProps } = useDropzone({
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png']
    },
    maxSize: GALLERY_MAX_SIZE,
    onDrop: useCallback(async (acceptedFiles: File[]) => {
      setErrors(prev => ({ ...prev, gallery: '' }));
      
      // Check total file limit
      if (galleryImages.length + acceptedFiles.length > GALLERY_MAX_COUNT) {
        setErrors(prev => ({ 
          ...prev, 
          gallery: `Maximum ${GALLERY_MAX_COUNT} gallery images allowed` 
        }));
        return;
      }

      const newImages: string[] = [];
      const invalidFiles: File[] = [];

      // Validate each file dimensions
      for (const file of acceptedFiles) {
        const isValidDimensions = await validateImageDimensions(file, GALLERY_DIMENSIONS.width, GALLERY_DIMENSIONS.height);
        if (isValidDimensions) {
          const dataUrl = await new Promise<string>((resolve) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result as string);
            reader.readAsDataURL(file);
          });
          newImages.push(dataUrl);
        } else {
          invalidFiles.push(file);
        }
      }

      // Handle validation errors
      if (invalidFiles.length > 0) {
        setErrors(prev => ({ 
          ...prev, 
          gallery: `${invalidFiles.length} image(s) have invalid dimensions. Required: ${GALLERY_DIMENSIONS.width}x${GALLERY_DIMENSIONS.height}px`
        }));
      }

      if (newImages.length > 0) {
        const updatedImages = [...galleryImages, ...newImages];
        setGalleryImages(updatedImages);
        onGalleryUpload?.(updatedImages);
      }
    }, [galleryImages, onGalleryUpload])
  });

  const removeLogo = (e: React.MouseEvent) => {
    e.stopPropagation();
    setLogo(null);
    setErrors(prev => ({ ...prev, logo: '' }));
    onLogoUpload?.('');
  };

  const removeBackgroundImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setBackgroundImage(null);
    setErrors(prev => ({ ...prev, background: '' }));
    onBackgroundUpload?.('');
  };

  const removeGalleryImage = (index: number, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = galleryImages.filter((_, i) => i !== index);
    setGalleryImages(updated);
    setErrors(prev => ({ ...prev, gallery: '' }));
    onGalleryUpload?.(updated);
  };

  const renderLogoDropzone = () => (
    <div {...getLogoRootProps()} className="dropzone dz-clickable p-4 my-3">
      <input {...getLogoInputProps()} />
      {!logo ? (
        <div className="text-center">
          <BsPatchPlus className='fs-2 mb-3'/>
          <p className="text-center">Drop logo here</p>
        </div>
      ) : (
        <div className="position-relative">
          <img 
            src={logo} 
            alt="Logo" 
            className="img-fluid"
            style={{ maxHeight: '200px' }}
          />
          <button
            type="button"
            className="btn btn-sm btn-danger position-absolute top-0 end-0 p-0"
            style={{ transform: 'translate(50%, -50%)' }}
            onClick={removeLogo}
          >
            <BsX size={16} />
          </button>
        </div>
      )}
      {errors.logo && <div className="text-danger small mt-2">{errors.logo}</div>}
    </div>
  );

  const renderBackgroundDropzone = () => (
    <div {...getBackgroundRootProps()} className="dropzone dz-clickable p-4 my-3">
      <input {...getBackgroundInputProps()} />
      {!backgroundImage ? (
        <div className="text-center">
          <BsPatchPlus className='fs-2 mb-3'/>
          <p className="text-center">Drop background here</p>
        </div>
      ) : (
        <div className="position-relative">
          <img 
            src={backgroundImage} 
            alt="Background" 
            className="img-fluid"
            style={{ maxHeight: '200px' }}
          />
          <button
            type="button"
            className="btn btn-sm btn-danger position-absolute top-0 end-0 p-0"
            style={{ transform: 'translate(50%, -50%)' }}
            onClick={removeBackgroundImage}
          >
            <BsX size={16} />
          </button>
        </div>
      )}
      {errors.background && <div className="text-danger small mt-2">{errors.background}</div>}
    </div>
  );

  const renderGalleryDropzone = () => (
    <div {...getGalleryRootProps()} className="dropzone dz-clickable p-4 my-3">
      <input {...getGalleryInputProps()} />
      <div className="text-center">
        <BsPatchPlus className='fs-2 mb-3'/>
        <p className="text-center">Drop gallery images here</p>
      </div>
      <div className="d-flex flex-wrap gap-2 mt-3">
        {galleryImages.map((img, index) => (
          <div key={index} className="position-relative" style={{ width: '100px', height: '100px' }}>
            <img
              src={img}
              alt={`Gallery ${index + 1}`}
              className="img-cover rounded border"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <button
              type="button"
              className="btn btn-sm btn-danger position-absolute top-0 end-0 p-0"
              style={{ transform: 'translate(50%, -50%)' }}
              onClick={(e) => removeGalleryImage(index, e)}
            >
              <BsX size={16} />
            </button>
          </div>
        ))}
      </div>
      {errors.gallery && <div className="text-danger small mt-2">{errors.gallery}</div>}
    </div>
  );

  return (
    <div className="card-body">
      <div className="row g-4">
        <div className="col-lg-4 col-md-6">
          <label className="lableTitle">Upload Logo (Single)</label>
          {renderLogoDropzone()}
          <label className="smart-text text-md">
            Dimensions: {LOGO_DIMENSIONS.width}×{LOGO_DIMENSIONS.height}px • Max size: {LOGO_MAX_SIZE / (1024 * 1024)}MB
          </label>
        </div>

        <div className="col-lg-4 col-md-6">
          <label className="lableTitle">Background Image (Single)</label>
          {renderBackgroundDropzone()}
          <label className="smart-text text-md">
            Dimensions: {BACKGROUND_DIMENSIONS.width}×{BACKGROUND_DIMENSIONS.height}px • Max size: {BACKGROUND_MAX_SIZE / (1024 * 1024)}MB
          </label>
        </div>

        <div className="col-lg-4 col-md-12">
          <label className="lableTitle">Gallery Files (Max {GALLERY_MAX_COUNT})</label>
          {renderGalleryDropzone()}
          <label className="smart-text text-md">
            Dimensions: {GALLERY_DIMENSIONS.width}×{GALLERY_DIMENSIONS.height}px • Max size: {GALLERY_MAX_SIZE / (1024 * 1024)}MB each
          </label>
        </div>
      </div>
    </div>
  );
}