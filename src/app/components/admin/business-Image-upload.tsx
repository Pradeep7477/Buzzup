// components/admin/image-uplod.tsx
'use client'
import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { BsPatchPlus, BsImage } from 'react-icons/bs';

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

// Updated dimensions
const LOGO_DIMENSIONS = { width: 2000, height: 1150 };
const FEATURED_DIMENSIONS = { width: 3000, height: 2000 };
const GALLERY_DIMENSIONS = { width: 3000, height: 2000 };

export default function ImageUplod({
    onLogoUpload,
    onFeaturedUpload,
    onGalleryUpload
}: ImageUplodProps) {
    const [logo, setLogo] = useState<string | null>(null);
    const [featuredImages, setFeaturedImages] = useState<string[]>([]);
    const [galleryFiles, setGalleryFiles] = useState<GalleryFile[]>([]);
    const [logoError, setLogoError] = useState<string | null>(null);
    const [featuredErrors, setFeaturedErrors] = useState<string[]>([]);
    const [galleryErrors, setGalleryErrors] = useState<string[]>([]);

    // Function to validate image dimensions
    const validateImageDimensions = (file: File, requiredWidth: number, requiredHeight: number): Promise<boolean> => {
        return new Promise((resolve) => {
            const img = new Image();
            const objectUrl = URL.createObjectURL(file);

            img.onload = () => {
                URL.revokeObjectURL(objectUrl);
                resolve(img.width === requiredWidth && img.height === requiredHeight);
            };

            img.onerror = () => {
                URL.revokeObjectURL(objectUrl);
                resolve(false);
            };

            img.src = objectUrl;
        });
    };

    // Logo upload (single file)
    const { getRootProps: getLogoRootProps, getInputProps: getLogoInputProps } = useDropzone({
        accept: {
            'image/*': ['.jpeg', '.jpg', '.png']
        },
        maxFiles: 1,
        onDrop: useCallback(async (acceptedFiles: File[]) => {
            setLogoError(null);
            if (acceptedFiles.length === 0) return;

            const file = acceptedFiles[0];
            const isValid = await validateImageDimensions(
                file,
                LOGO_DIMENSIONS.width,
                LOGO_DIMENSIONS.height
            );

            if (!isValid) {
                setLogoError(`Logo must be exactly ${LOGO_DIMENSIONS.width}x${LOGO_DIMENSIONS.height}px`);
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

    // Featured images upload (multiple images)
    const { getRootProps: getFeaturedRootProps, getInputProps: getFeaturedInputProps } = useDropzone({
        accept: {
            'image/*': ['.jpeg', '.jpg', '.png']
        },
        onDrop: useCallback(async (acceptedFiles: File[]) => {
            setFeaturedErrors([]);
            const errors: string[] = [];
            const validImages: string[] = [];

            // Process files sequentially to maintain order
            for (const file of acceptedFiles) {
                const isValid = await validateImageDimensions(
                    file,
                    FEATURED_DIMENSIONS.width,
                    FEATURED_DIMENSIONS.height
                );

                if (!isValid) {
                    errors.push(`${file.name}: Must be ${FEATURED_DIMENSIONS.width}x${FEATURED_DIMENSIONS.height}px`);
                    continue;
                }

                const dataUrl = await new Promise<string>((resolve) => {
                    const reader = new FileReader();
                    reader.onload = () => resolve(reader.result as string);
                    reader.readAsDataURL(file);
                });

                validImages.push(dataUrl);
            }

            if (errors.length > 0) {
                setFeaturedErrors(errors);
            }

            if (validImages.length > 0) {
                setFeaturedImages(prev => {
                    const updated = [...prev, ...validImages];
                    onFeaturedUpload?.(updated);
                    return updated;
                });
            }
        }, [onFeaturedUpload])
    });

    // Gallery files upload (images only)
    const { getRootProps: getGalleryRootProps, getInputProps: getGalleryInputProps } = useDropzone({
        accept: {
            'image/*': ['.jpeg', '.jpg', '.png']
        },
        onDrop: useCallback(async (acceptedFiles: File[]) => {
            setGalleryErrors([]);
            const errors: string[] = [];
            const validFiles: GalleryFile[] = [];

            for (const file of acceptedFiles) {
                const isValid = await validateImageDimensions(
                    file,
                    GALLERY_DIMENSIONS.width,
                    GALLERY_DIMENSIONS.height
                );

                if (!isValid) {
                    errors.push(`${file.name}: Must be ${GALLERY_DIMENSIONS.width}x${GALLERY_DIMENSIONS.height}px`);
                    continue;
                }

                const dataUrl = await new Promise<string>((resolve) => {
                    const reader = new FileReader();
                    reader.onload = () => resolve(reader.result as string);
                    reader.readAsDataURL(file);
                });

                validFiles.push({
                    type: 'image',
                    data: dataUrl,
                    name: file.name
                });
            }

            if (errors.length > 0) {
                setGalleryErrors(errors);
            }

            if (validFiles.length > 0) {
                setGalleryFiles(prev => {
                    const updated = [...prev, ...validFiles];
                    onGalleryUpload?.(updated);
                    return updated;
                });
            }
        }, [onGalleryUpload])
    });

    // Render functions with error displays
    const renderLogoDropzone = () => (
        <div {...getLogoRootProps()} className="dropzone dz-clickable p-4 my-3 border rounded">
            <input {...getLogoInputProps()} />
            {!logo ? (
                <div className="text-center">
                    <BsPatchPlus className='fs-2 mb-3' />
                    <p>Drop logo here</p>
                    <small className="text-muted">
                        Required: {LOGO_DIMENSIONS.width}×{LOGO_DIMENSIONS.height}px
                    </small>
                </div>
            ) : (
                <div className="text-center">
                    <img
                        src={logo}
                        alt="Logo"
                        className="img-fluid"
                        style={{
                            maxWidth: '100%',
                            height: 'auto',
                            maxHeight: '300px',
                            border: '1px dashed #ccc',
                            padding: '5px'
                        }}
                    />
                </div>
            )}
            {logoError && (
                <div className="text-danger mt-2 small">{logoError}</div>
            )}
        </div>
    );

    const renderFeaturedDropzone = () => (
        <div {...getFeaturedRootProps()} className="dropzone dz-clickable p-4 my-3 border rounded">
            <input {...getFeaturedInputProps()} />
            <div className="text-center">
                <BsPatchPlus className='fs-2 mb-3' />
                <p>Drop featured images here</p>
                <small className="text-muted">
                    Required: {FEATURED_DIMENSIONS.width}×{FEATURED_DIMENSIONS.height}px
                </small>
            </div>

            <div className="d-flex flex-wrap gap-2 mt-3">
                {featuredImages.map((img, index) => (
                    <div key={index} className="position-relative" style={{ width: '100px', height: '100px' }}>
                        <img
                            src={img}
                            alt={`Featured ${index}`}
                            className="h-100 w-100"
                            style={{ objectFit: 'cover' }}
                        />
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                setFeaturedImages(prev => {
                                    const updated = prev.filter((_, i) => i !== index);
                                    onFeaturedUpload?.(updated);
                                    return updated;
                                });
                            }}
                            className="btn btn-sm btn-danger position-absolute"
                            style={{ top: 0, right: 0 }}
                        >
                            ×
                        </button>
                    </div>
                ))}
            </div>

            {featuredErrors.length > 0 && (
                <div className="mt-2">
                    {featuredErrors.map((error, i) => (
                        <div key={i} className="text-danger small">{error}</div>
                    ))}
                </div>
            )}
        </div>
    );

    const renderGalleryDropzone = () => (
        <div {...getGalleryRootProps()} className="dropzone dz-clickable p-4 my-3 border rounded">
            <input {...getGalleryInputProps()} />
            <div className="text-center">
                <BsPatchPlus className='fs-2 mb-3' />
                <p>Drop gallery images here</p>
                <small className="text-muted">
                    Required: {GALLERY_DIMENSIONS.width}×{GALLERY_DIMENSIONS.height}px
                </small>
            </div>

            <div className="d-flex flex-wrap gap-2 mt-3">
                {galleryFiles.map((file, index) => (
                    <div key={index} className="position-relative" style={{ width: '100px', height: '100px' }}>
                        <img
                            src={file.data}
                            alt={`Gallery ${index}`}
                            className="h-100 w-100"
                            style={{ objectFit: 'cover' }}
                        />
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                setGalleryFiles(prev => {
                                    const updated = prev.filter((_, i) => i !== index);
                                    onGalleryUpload?.(updated);
                                    return updated;
                                });
                            }}
                            className="btn btn-sm btn-danger position-absolute"
                            style={{ top: 0, right: 0 }}
                        >
                            ×
                        </button>
                    </div>
                ))}
            </div>

            {galleryErrors.length > 0 && (
                <div className="mt-2">
                    {galleryErrors.map((error, i) => (
                        <div key={i} className="text-danger small">{error}</div>
                    ))}
                </div>
            )}
        </div>
    );

    return (
        <div className="card-body">
            <div className="row g-4">
                <div className="col-lg-4 col-md-6">
                    <label className="lableTitle fw-bold d-block mb-2">Upload Logo (Single)</label>
                    {renderLogoDropzone()}
                    <div className="smart-text text-md mt-2">
                        Dimensions: {LOGO_DIMENSIONS.width}×{LOGO_DIMENSIONS.height}px | Max: 2MB
                    </div>
                </div>

                <div className="col-lg-4 col-md-6">
                    <label className="lableTitle fw-bold d-block mb-2">Featured Images (Multiple)</label>
                    {renderFeaturedDropzone()}
                    <div className="smart-text text-md mt-2">
                        Dimensions: {FEATURED_DIMENSIONS.width}×{FEATURED_DIMENSIONS.height}px | Max: 5MB each
                    </div>
                </div>

                <div className="col-lg-4 col-md-12">
                    <label className="lableTitle fw-bold d-block mb-2">Gallery Images (Multiple)</label>
                    {renderGalleryDropzone()}
                    <div className="smart-text text-md mt-2">
                        Dimensions: {GALLERY_DIMENSIONS.width}×{GALLERY_DIMENSIONS.height}px | Max: 5MB each
                    </div>
                </div>
            </div>
        </div>
    );
}

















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