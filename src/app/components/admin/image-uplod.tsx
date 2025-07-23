// components/admin/image-uplod.tsx
'use client'
import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { BsPatchPlus, BsFilePdf, BsImage } from 'react-icons/bs';

// type FileType = 'image'| 'pdf';
type FileType = 'image';

type GalleryFile = {
  type: FileType;
  data: string;
  name: string;
};

type ImageUplodProps = {
  onLogoUpload?: (file: string) => void;
  onFeaturedUpload?: (files: string[]) => void;
  onGalleryUpload?: (files: GalleryFile[]) => void;
};

export default function ImageUplod({ 
  onLogoUpload, 
  onFeaturedUpload, 
  onGalleryUpload 
}: ImageUplodProps) {
  const [logo, setLogo] = useState<string | null>(null);
  const [featuredImages, setFeaturedImages] = useState<string[]>([]);
  const [galleryFiles, setGalleryFiles] = useState<GalleryFile[]>([]);

  // Logo upload (single file)
  const { getRootProps: getLogoRootProps, getInputProps: getLogoInputProps } = useDropzone({
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png']
    },
    maxFiles: 1,
    onDrop: useCallback((acceptedFiles: File[]) => {
      acceptedFiles.forEach((file) => {
        const reader = new FileReader();
        reader.onload = () => {
          const dataUrl = reader.result as string;
          setLogo(dataUrl);
          onLogoUpload?.(dataUrl);
        };
        reader.readAsDataURL(file);
      });
    }, [onLogoUpload])
  });

  // Featured images upload (multiple images)
  const { getRootProps: getFeaturedRootProps, getInputProps: getFeaturedInputProps } = useDropzone({
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png']
    },
    onDrop: useCallback((acceptedFiles: File[]) => {
      const newImages: string[] = [];
      acceptedFiles.forEach((file) => {
        const reader = new FileReader();
        reader.onload = () => {
          const dataUrl = reader.result as string;
          newImages.push(dataUrl);
          if (newImages.length === acceptedFiles.length) {
            setFeaturedImages(prev => [...prev, ...newImages]);
            onFeaturedUpload?.([...featuredImages, ...newImages]);
          }
        };
        reader.readAsDataURL(file);
      });
    }, [featuredImages, onFeaturedUpload])
  });

  // Gallery files upload (multiple files - images or PDFs)
  const { getRootProps: getGalleryRootProps, getInputProps: getGalleryInputProps } = useDropzone({
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png'],
      'application/pdf': ['.pdf']
    },
    onDrop: useCallback((acceptedFiles: File[]) => {
      const newFiles: GalleryFile[] = [];
      acceptedFiles.forEach((file) => {
        const reader = new FileReader();
        reader.onload = () => {
          const dataUrl = reader.result as string;
          // const type = file.type.includes('image') ? 'image' : 'pdf';
          newFiles.push({
            type :'image',
            data: dataUrl,
            name: file.name
          });
          if (newFiles.length === acceptedFiles.length) {
            setGalleryFiles(prev => [...prev, ...newFiles]);
            onGalleryUpload?.([...galleryFiles, ...newFiles]);
          }
        };
        reader.readAsDataURL(file);
      });
    }, [galleryFiles, onGalleryUpload])
  });

  const renderLogoDropzone = () => (
    <div {...getLogoRootProps()} className="dropzone dz-clickable p-4 my-3">
      <input {...getLogoInputProps()} />
      {!logo ? (
        <>
          <div className="text-center">
            <BsPatchPlus className='fs-2 mb-3'/>
            <p className="text-center">Drop logo here</p>
          </div>
        </>
      ) : (
        <div>
          <img src={logo} alt="Logo" style={{ width: '100%', height: 'auto' }} />
        </div>
      )}
    </div>
  );

  const renderFeaturedDropzone = () => (
    <div {...getFeaturedRootProps()} className="dropzone dz-clickable p-4 my-3">
      <input {...getFeaturedInputProps()} />
      <div className="text-center">
        <BsPatchPlus className='fs-2 mb-3'/>
        <p className="text-center">Drop featured images here</p>
      </div>
      <div className="d-flex flex-wrap gap-2 mt-3">
        {featuredImages.map((img, index) => (
          <div key={index} style={{ width: '100px', height: '100px', position: 'relative' }}>
            <img src={img} alt={`Featured ${index}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            <button 
              onClick={(e) => {
                e.stopPropagation();
                const updated = featuredImages.filter((_, i) => i !== index);
                setFeaturedImages(updated);
                onFeaturedUpload?.(updated);
              }}
              className="btn btn-sm btn-danger"
              style={{ position: 'absolute', top: 0, right: 0 }}
            >
              ×
            </button>
          </div>
        ))}
      </div>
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
        {galleryFiles.map((file, index) => (
          <div key={index} style={{ width: '100px', height: '100px', position: 'relative' }}>
            {file.type === 'image' ? (
              <img src={file.data} alt={`Gallery ${index}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : (
              <div className="d-flex flex-column align-items-center justify-content-center h-100">
                <BsFilePdf className="fs-3" />
                <small className="text-truncate" style={{ width: '90px' }}>{file.name}</small>
              </div>
            )}
            <button 
              onClick={(e) => {
                e.stopPropagation();
                const updated = galleryFiles.filter((_, i) => i !== index);
                setGalleryFiles(updated);
                onGalleryUpload?.(updated);
              }}
              className="btn btn-sm btn-danger"
              style={{ position: 'absolute', top: 0, right: 0 }}
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="card-body">
      <div className="row g-4">
        <div className="col-lg-4 col-md-6">
          <label className="lableTitle">Upload Logo (Single)</label>
          {renderLogoDropzone()}
          <label className="smart-text text-md">Maximum file size: 2 MB.</label>
        </div>

        <div className="col-lg-4 col-md-6">
          <label className="lableTitle">Featured Images (Multiple)</label>
          {renderFeaturedDropzone()}
          <label className="smart-text text-md">Maximum file size: 2 MB each.</label>
        </div>

        <div className="col-lg-4 col-md-12">
          <label className="lableTitle">Gallery Files (Multiple)</label>
          {renderGalleryDropzone()}
          <label className="smart-text text-md">Images, max 5 MB each.</label>
        </div>
      </div>
    </div>
  );
}