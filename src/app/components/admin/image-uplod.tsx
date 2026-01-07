// // components/admin/image-uplod.tsx
// 'use client'
// import React, { useCallback, useState } from 'react';
// import { useDropzone } from 'react-dropzone';
// import { BsPatchPlus, BsFilePdf, BsImage } from 'react-icons/bs';

// type FileType = 'image' | 'pdf';

// type GalleryFile = {
//   type: FileType;
//   data: string;
//   name: string;
// };

// type ImageUplodProps = {
//   onLogoUpload?: (file: string) => void;
//   onFeaturedUpload?: (files: string[]) => void;
//   onGalleryUpload?: (files: GalleryFile[]) => void;
// };

// export default function ImageUplod({ 
//   onLogoUpload, 
//   onFeaturedUpload, 
//   onGalleryUpload 
// }: ImageUplodProps) {
//   const [logo, setLogo] = useState<string | null>(null);
//   const [featuredImages, setFeaturedImages] = useState<string[]>([]);
//   const [galleryFiles, setGalleryFiles] = useState<GalleryFile[]>([]);

//   // Logo upload (single file)
//   const { getRootProps: getLogoRootProps, getInputProps: getLogoInputProps } = useDropzone({
//     accept: {
//       'image/*': ['.jpeg', '.jpg', '.png']
//     },
//     maxFiles: 1,
//     onDrop: useCallback((acceptedFiles: File[]) => {
//       acceptedFiles.forEach((file) => {
//         const reader = new FileReader();
//         reader.onload = () => {
//           const dataUrl = reader.result as string;
//           setLogo(dataUrl);
//           onLogoUpload?.(dataUrl);
//         };
//         reader.readAsDataURL(file);
//       });
//     }, [onLogoUpload])
//   });

//   // Featured images upload (multiple images)
//   const { getRootProps: getFeaturedRootProps, getInputProps: getFeaturedInputProps } = useDropzone({
//     accept: {
//       'image/*': ['.jpeg', '.jpg', '.png']
//     },
//     onDrop: useCallback((acceptedFiles: File[]) => {
//       const newImages: string[] = [];
//       acceptedFiles.forEach((file) => {
//         const reader = new FileReader();
//         reader.onload = () => {
//           const dataUrl = reader.result as string;
//           newImages.push(dataUrl);
//           if (newImages.length === acceptedFiles.length) {
//             setFeaturedImages(prev => [...prev, ...newImages]);
//             onFeaturedUpload?.([...featuredImages, ...newImages]);
//           }
//         };
//         reader.readAsDataURL(file);
//       });
//     }, [featuredImages, onFeaturedUpload])
//   });

//   // Gallery files upload (multiple files - images or PDFs)
//   const { getRootProps: getGalleryRootProps, getInputProps: getGalleryInputProps } = useDropzone({
//     accept: {
//       'image/*': ['.jpeg', '.jpg', '.png'],
//       'application/pdf': ['.pdf']
//     },
//     onDrop: useCallback((acceptedFiles: File[]) => {
//       const newFiles: GalleryFile[] = [];
//       acceptedFiles.forEach((file) => {
//         const reader = new FileReader();
//         reader.onload = () => {
//           const dataUrl = reader.result as string;
//           const type = file.type.includes('image') ? 'image' : 'pdf';
//           newFiles.push({
//             type,
//             data: dataUrl,
//             name: file.name
//           });
//           if (newFiles.length === acceptedFiles.length) {
//             setGalleryFiles(prev => [...prev, ...newFiles]);
//             onGalleryUpload?.([...galleryFiles, ...newFiles]);
//           }
//         };
//         reader.readAsDataURL(file);
//       });
//     }, [galleryFiles, onGalleryUpload])
//   });

//   const renderLogoDropzone = () => (
//     <div {...getLogoRootProps()} className="dropzone dz-clickable p-4 my-3">
//       <input {...getLogoInputProps()} />
//       {!logo ? (
//         <>
//           <div className="text-center">
//             <BsPatchPlus className='fs-2 mb-3'/>
//             <p className="text-center">Drop logo here</p>
//           </div>
//         </>
//       ) : (
//         <div>
//           <img src={logo} alt="Logo" style={{ width: '100%', height: 'auto' }} />
//         </div>
//       )}
//     </div>
//   );

//   const renderFeaturedDropzone = () => (
//     <div {...getFeaturedRootProps()} className="dropzone dz-clickable p-4 my-3">
//       <input {...getFeaturedInputProps()} />
//       <div className="text-center">
//         <BsPatchPlus className='fs-2 mb-3'/>
//         <p className="text-center">Drop featured images here</p>
//       </div>
//       <div className="d-flex flex-wrap gap-2 mt-3">
//         {featuredImages.map((img, index) => (
//           <div key={index} style={{ width: '100px', height: '100px', position: 'relative' }}>
//             <img src={img} alt={`Featured ${index}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
//             <button 
//               onClick={(e) => {
//                 e.stopPropagation();
//                 const updated = featuredImages.filter((_, i) => i !== index);
//                 setFeaturedImages(updated);
//                 onFeaturedUpload?.(updated);
//               }}
//               className="btn btn-sm btn-danger"
//               style={{ position: 'absolute', top: 0, right: 0 }}
//             >
//               ×
//             </button>
//           </div>
//         ))}
//       </div>
//     </div>
//   );

//   const renderGalleryDropzone = () => (
//     <div {...getGalleryRootProps()} className="dropzone dz-clickable p-4 my-3">
//       <input {...getGalleryInputProps()} />
//       <div className="text-center">
//         <BsPatchPlus className='fs-2 mb-3'/>
//         <p className="text-center">Drop gallery files here (images or PDFs)</p>
//       </div>
//       <div className="d-flex flex-wrap gap-2 mt-3">
//         {galleryFiles.map((file, index) => (
//           <div key={index} style={{ width: '100px', height: '100px', position: 'relative' }}>
//             {file.type === 'image' ? (
//               <img src={file.data} alt={`Gallery ${index}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
//             ) : (
//               <div className="d-flex flex-column align-items-center justify-content-center h-100">
//                 <BsFilePdf className="fs-3" />
//                 <small className="text-truncate" style={{ width: '90px' }}>{file.name}</small>
//               </div>
//             )}
//             <button 
//               onClick={(e) => {
//                 e.stopPropagation();
//                 const updated = galleryFiles.filter((_, i) => i !== index);
//                 setGalleryFiles(updated);
//                 onGalleryUpload?.(updated);
//               }}
//               className="btn btn-sm btn-danger"
//               style={{ position: 'absolute', top: 0, right: 0 }}
//             >
//               ×
//             </button>
//           </div>
//         ))}
//       </div>
//     </div>
//   );

//   return (
//     <div className="card-body">
//       <div className="row g-4">
//         <div className="col-lg-4 col-md-6">
//           <label className="lableTitle">Upload Logo (Single)</label>
//           {renderLogoDropzone()}
//           <label className="smart-text text-md">Maximum file size: 2 MB.</label>
//         </div>

//         <div className="col-lg-4 col-md-6">
//           <label className="lableTitle">Featured Images (Multiple)</label>
//           {renderFeaturedDropzone()}
//           <label className="smart-text text-md">Maximum file size: 2 MB each.</label>
//         </div>

//         <div className="col-lg-4 col-md-12">
//           <label className="lableTitle">Gallery Files (Multiple)</label>
//           {renderGalleryDropzone()}
//           <label className="smart-text text-md">Images or PDFs, max 5 MB each.</label>
//         </div>
//       </div>
//     </div>
//   );
// }



// components/admin/image-uplod.tsx
'use client'
import React, { useCallback, useState, useEffect } from 'react';
import { useDropzone } from 'react-dropzone';
import { BsPatchPlus, BsX } from 'react-icons/bs';

// Configurable dimensions
const LOGO_DIMENSIONS = { width: 640, height: 454 };
const BACKGROUND_DIMENSIONS = { width: 1920, height: 1280 };
const GALLERY_DIMENSIONS = { width: 1920, height: 1280 };
const cropToExactSize = (
  file: File,
  targetWidth: number,
  targetHeight: number
): Promise<string> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = targetWidth;
      canvas.height = targetHeight;

      const ctx = canvas.getContext('2d');
      if (!ctx) return reject('Canvas not supported');

      const scale = Math.max(
        targetWidth / img.width,
        targetHeight / img.height
      );

      const scaledWidth = img.width * scale;
      const scaledHeight = img.height * scale;

      const offsetX = (scaledWidth - targetWidth) / 2;
      const offsetY = (scaledHeight - targetHeight) / 2;

      ctx.drawImage(
        img,
        -offsetX,
        -offsetY,
        scaledWidth,
        scaledHeight
      );

      resolve(canvas.toDataURL('image/jpeg', 0.9));
    };

    img.onerror = reject;
    img.src = URL.createObjectURL(file);
  });
};


// Configurable file sizes
const LOGO_MAX_SIZE = 2 * 1024 * 1024; // 2MB
const BACKGROUND_MAX_SIZE = 5 * 1024 * 1024; // 5MB
const GALLERY_MAX_SIZE = 5 * 1024 * 1024; // 5MB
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
  const validateImageDimensions = async (
    file: File, 
    requiredWidth: number, 
    requiredHeight: number
  ): Promise<boolean> => {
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

  // Logo upload
  const { getRootProps: getLogoRootProps, getInputProps: getLogoInputProps } = useDropzone({
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png']
    },
    maxFiles: 1,
    maxSize: LOGO_MAX_SIZE,
  onDrop: useCallback(async (acceptedFiles: File[]) => {debugger
  setErrors(prev => ({ ...prev, logo: '' }));
  const file = acceptedFiles[0];

  const isValidDimensions = await validateImageDimensions(
    file,
    LOGO_DIMENSIONS.width,
    LOGO_DIMENSIONS.height
  );

  let finalImage: string;

  if (!isValidDimensions) {
    // 🔥 AUTO CROP
    finalImage = await cropToExactSize(
      file,
      LOGO_DIMENSIONS.width,
      LOGO_DIMENSIONS.height
    );
  } else {
    finalImage = await new Promise<string>((resolve) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.readAsDataURL(file);
    });
  }

  setLogo(finalImage);
  onLogoUpload?.(finalImage);
}, [onLogoUpload])

  });

  // Background image upload
  const { getRootProps: getBackgroundRootProps, getInputProps: getBackgroundInputProps } = useDropzone({
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png']
    },
    maxFiles: 1,
    maxSize: BACKGROUND_MAX_SIZE,
  onDrop: useCallback(async (acceptedFiles: File[]) => {
  setErrors(prev => ({ ...prev, background: '' }));
  const file = acceptedFiles[0];

  const isValidDimensions = await validateImageDimensions(
    file,
    BACKGROUND_DIMENSIONS.width,
    BACKGROUND_DIMENSIONS.height
  );

  let finalImage: string;

  if (!isValidDimensions) {
    finalImage = await cropToExactSize(
      file,
      BACKGROUND_DIMENSIONS.width,
      BACKGROUND_DIMENSIONS.height
    );
  } else {
    finalImage = await new Promise<string>((resolve) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.readAsDataURL(file);
    });
  }

  setBackgroundImage(finalImage);
  onBackgroundUpload?.(finalImage);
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

  if (galleryImages.length + acceptedFiles.length > GALLERY_MAX_COUNT) {
    setErrors(prev => ({
      ...prev,
      gallery: `Maximum ${GALLERY_MAX_COUNT} gallery images allowed`
    }));
    return;
  }

  const newImages: string[] = [];

  for (const file of acceptedFiles) {
    if (file.size > GALLERY_MAX_SIZE) continue;

    const isValidDimensions = await validateImageDimensions(
      file,
      GALLERY_DIMENSIONS.width,
      GALLERY_DIMENSIONS.height
    );

    const finalImage = !isValidDimensions
      ? await cropToExactSize(file, GALLERY_DIMENSIONS.width, GALLERY_DIMENSIONS.height)
      : await new Promise<string>((resolve) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result as string);
          reader.readAsDataURL(file);
        });

    newImages.push(finalImage);
  }

  if (newImages.length) {
    const updated = [...galleryImages, ...newImages];
    setGalleryImages(updated);
    onGalleryUpload?.(updated);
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
          <p className="text-center">Drop background image here</p>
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