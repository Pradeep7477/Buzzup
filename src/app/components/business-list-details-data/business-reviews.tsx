'use client'

import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import { FaStar, FaTimes, FaPlay, FaVideo, FaStarHalfAlt } from 'react-icons/fa'
import { CreateReview, getReview } from '@/app/services/admin-services'
import SweetAlertService from '@/app/services/SweetAlertService'
import { generateSessionId } from '@/utils/activityLogger'
import { CreateUserActivityLog } from '@/app/services/endUser-services'
import { useRouter } from 'next/navigation'
import Image from 'next/image';

const Select = dynamic(() => import('react-select'), { ssr: false })

export default function Reviews({ businessId }: { businessId: string }) {
    const router = useRouter()
    const [reviews, setReviews] = useState<any[]>([])
    const [description, setDescription] = useState('')
    const [rating, setRating] = useState<any>(null)
    const [mediaFiles, setMediaFiles] = useState<File[]>([])
    const [mediaPreviews, setMediaPreviews] = useState<string[]>([])
    const [isUploading, setIsUploading] = useState(false)
    const [userDetails, setUserDetails] = useState<any>(null)
    const fileInputRef = useRef<HTMLInputElement | null>(null)

    const options = [
        { value: '1', label: '1 Star - Very Poor' },
        { value: '2', label: '2 Star - Poor' },
        { value: '3', label: '3 Star - Medium' },
        { value: '4', label: '4 Star - Very Good' },
        { value: '5', label: '5 Star - Excellent' },
    ]

    // Function to get star color based on rating
    const getStarColor = (ratingValue: number) => {
        if (ratingValue >= 4.5) return '#22c55e'; // Green
        if (ratingValue >= 4.0) return '#84cc16'; // Lime green
        if (ratingValue >= 3.5) return '#eab308'; // Yellow
        if (ratingValue >= 3.0) return '#f97316'; // Orange
        if (ratingValue >= 2.0) return '#ef4444'; // Red
        return '#dc2626'; // Dark red
    }

    // Function to get rating badge color
    const getRatingBadgeColor = (ratingValue: number) => {
        if (ratingValue >= 4.5) return { bg: '#dcfce7', text: '#166534', border: '#86efac' };
        if (ratingValue >= 4.0) return { bg: '#f0fdf4', text: '#15803d', border: '#bbf7d0' };
        if (ratingValue >= 3.5) return { bg: '#fefce8', text: '#854d0e', border: '#fde047' };
        if (ratingValue >= 3.0) return { bg: '#fff7ed', text: '#9a3412', border: '#fdba74' };
        if (ratingValue >= 2.0) return { bg: '#fef2f2', text: '#991b1b', border: '#fca5a5' };
        return { bg: '#fee2e2', text: '#7f1d1d', border: '#f87171' };
    }

    // Function to render colored star rating
    const renderColoredStars = (ratingValue: number, size: number = 20) => {
        const fullStars = Math.floor(ratingValue);
        const hasHalfStar = ratingValue % 1 >= 0.5;
        const starColor = getStarColor(ratingValue);
        
        return (
            <div className="flex items-center gap-1">
                {[...Array(5)].map((_, index) => {
                    const starNumber = index + 1;
                    
                    if (starNumber <= fullStars) {
                        // Full star
                        return (
                            <FaStar 
                                key={index}
                                size={size}
                                style={{ color: starColor, fill: starColor }}
                            />
                        );
                    } else if (starNumber === fullStars + 1 && hasHalfStar) {
                        // Half star
                        return (
                            <div key={index} className="relative" style={{ width: size, height: size }}>
                                <FaStar 
                                    size={size}
                                    style={{ color: '#d1d5db', fill: '#d1d5db' }}
                                />
                                <div 
                                    className="absolute top-0 left-0 overflow-hidden"
                                    style={{ width: '50%', height: size }}
                                >
                                    <FaStar 
                                        size={size}
                                        style={{ color: starColor, fill: starColor, position: 'absolute', left: 0 }}
                                    />
                                </div>
                            </div>
                        );
                    } else {
                        // Empty star
                        return (
                            <FaStar 
                                key={index}
                                size={size}
                                style={{ color: '#d1d5db', fill: '#d1d5db' }}
                            />
                        );
                    }
                })}
            </div>
        );
    }

    // Function to render average stars with custom styling
    const renderAverageStars = (ratingValue: number) => {
        const starColor = getStarColor(ratingValue);
        
        return (
            <div className="flex items-center gap-1">
                {[...Array(5)].map((_, index) => {
                    const starPosition = index + 1;
                    const filledPercentage = Math.max(0, Math.min(100, (ratingValue - index) * 100));
                    
                    return (
                        <div key={index} className="relative" style={{ width: 28, height: 28 }}>
                            {/* Background star (gray) */}
                            <FaStar 
                                size={28}
                                style={{ color: '#d1d5db', fill: '#d1d5db', position: 'absolute' }}
                            />
                            {/* Foreground star (colored) with clip-path */}
                            <div 
                                className="absolute top-0 left-0 overflow-hidden"
                                style={{ width: `${filledPercentage}%`, height: 28 }}
                            >
                                <FaStar 
                                    size={28}
                                    style={{ color: starColor, fill: starColor, position: 'absolute', left: 0 }}
                                />
                            </div>
                        </div>
                    );
                })}
            </div>
        );
    }

    useEffect(() => {
        const storedDetails = localStorage.getItem('UserDetails')
        if (storedDetails) setUserDetails(JSON.parse(storedDetails))
    }, [])

    useEffect(() => {
        if (businessId) fetchReviews()
    }, [businessId])

    const fetchReviews = async () => {
        try {
            const res = await getReview(businessId)
            if (res?.isSuccessful) setReviews(res.data)
        } catch (err) {
            console.error('Error fetching reviews:', err)
        }
    }

    // Calculate average rating
    const averageRating = reviews.length > 0
        ? reviews.reduce((sum, review) => sum + (review.rating || 0), 0) / reviews.length
        : 0

    // Helpers
    const fileToBase64 = (file: File) =>
        new Promise<string>((resolve, reject) => {
            const reader = new FileReader()
            reader.readAsDataURL(file)
            reader.onload = () => resolve(reader.result as string)
            reader.onerror = (err) => reject(err)
        })

    const isVideoFile = (file: File | null | undefined) =>
        !!file && file.type.startsWith('video/')
    const isVideoUrl = (url: string) => {
        if (!url) return false
        const lower = url.toLowerCase()
        if (lower.startsWith('data:video')) return true
        const videoExtensions = ['.mp4', '.mov', '.avi', '.webm', '.ogg', '.mkv']
        return videoExtensions.some((ext) => lower.includes(ext))
    }

    // Read multiple files and produce previews in a single update (prevents many reflows)
    const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const files = event.target.files
        if (!files) return
        const newFilesArr = Array.from(files)

        if (mediaFiles.length + newFilesArr.length > 10) {
            SweetAlertService.info({ message: 'You can upload a maximum of 10 files.' })
            // reset input to allow re-select
            if (fileInputRef.current) fileInputRef.current.value = ''
            return
        }

        const validFiles: File[] = []
        for (const file of newFilesArr) {
            const fileType = file.type.split('/')[0]
            const isValidType = fileType === 'image' || fileType === 'video'
            const isValidSize = file.size <= 10 * 1024 * 1024

            if (!isValidType) {
                SweetAlertService.info({ message: `${file.name} is not a valid image or video file.` })
                continue
            }
            if (!isValidSize) {
                SweetAlertService.info({ message: `${file.name} exceeds 50MB size limit.` })
                continue
            }
            validFiles.push(file)
        }

        if (validFiles.length === 0) {
            if (fileInputRef.current) fileInputRef.current.value = ''
            return
        }

        // Read all previews at once (batch update)
        try {
            const previewPromises = validFiles.map((f) => fileToBase64(f))
            const newPreviews = await Promise.all(previewPromises)
            setMediaFiles((prev) => [...prev, ...validFiles])
            setMediaPreviews((prev) => [...prev, ...newPreviews])
        } catch (err) {
            console.error('Error creating previews', err)
        } finally {
            // reset input to allow selecting same file again if needed
            if (fileInputRef.current) fileInputRef.current.value = ''
        }
    }

    const removeMedia = (index: number) => {
        setMediaFiles((prev) => prev.filter((_, i) => i !== index))
        setMediaPreviews((prev) => prev.filter((_, i) => i !== index))
    }

    const handleSubmit = async () => {
        if (!userDetails) {
            router.push('/login')
            return
        }
        if (!description.trim() || !rating?.value) {
            SweetAlertService.info({ message: 'Please fill all required fields.' })
            return
        }

        setIsUploading(true)
        try {
            const mediaFilesBase64 = await Promise.all(mediaFiles.map((f) => fileToBase64(f)))

            const reviewPayload = {
                userId: userDetails.id,
                businessId,
                description: description.trim(),
                rating: parseInt(rating.value, 10),
                mediaFilesBase64,
            }

            await CreateReview(reviewPayload)
            await fetchReviews()
            setDescription('')
            setRating(null)
            setMediaFiles([])
            setMediaPreviews([])
            SweetAlertService.success({ message: 'Review submitted successfully!' })
        } catch (err) {
            console.error('Error submitting review:', err)
            SweetAlertService.error('Something went wrong while submitting the review.')
        } finally {
            setIsUploading(false)
        }
    }

    // Media grid for existing reviews (URLs or base64)
    const MediaGrid = ({ mediaUrls }: { mediaUrls: string[] }) => {
        if (!mediaUrls || mediaUrls.length === 0) return null

        // keep consistent item aspect ratio and height so layout doesn't jump
        return (
            <div className="media-grid gap-3 mt-4">
                {mediaUrls.map((url, i) => (
                    <div key={i} className="media-item overflow-hidden rounded-lg border border-gray-200 bg-gray-50">
                        {isVideoUrl(url) ? (
                            <div className="media-item-inner">
                                <video
                                    controls
                                    preload="metadata"
                                    className="media-video"
                                // prevents autoplay; user will hit play.
                                >
                                    <source src={url || ""} />
                                    Your browser does not support the video tag.
                                </video>
                                <div className="media-play-overlay" aria-hidden>
                                    <FaPlay />
                                </div>
                            </div>
                        ) : (
                            <div className="media-item-inner">
                                <img src={url || ""} alt={`review-media-${i}`} className="media-image" />
                            </div>
                        )}
                    </div>
                ))}
            </div>
        )
    }

    // Media preview grid (for selected files)
    const MediaPreviewGrid = ({ previews, files }: { previews: string[]; files: File[] }) => {
        if (previews.length === 0) return null

        // fixed preview container height to stop reflow while typing
        return (
            <div className="media-previews mt-3">
                <h6 className="mb-2">Selected Media ({files.length}/10):</h6>

                <div className="d-flex flex-wrap gap-3">

                    {previews.map((p: string, idx: number) => {
                        const file = files[idx];
                        const isVideo = file && file.type.startsWith("video");

                        return (
                            <div key={idx} className="media-preview position-relative">

                                {isVideo ? (
                                    <video
                                        src={p}
                                        controls
                                        className="rounded"
                                        style={{
                                            width: "380px",
                                            height: "250px",
                                            objectFit: "cover"
                                        }}
                                    />
                                ) : (
                                    <Image
                                        src={p}
                                        alt={`preview-${idx}`}
                                        width={380}
                                        height={250}
                                        className="rounded"
                                        style={{ objectFit: "cover" }}
                                    />
                                )}

                                {/* Remove button on top-right */}
                                <button
                                    className="remove-btn position-absolute top-0 end-0 m-2 btn btn-light rounded-circle p-1"
                                    onClick={() => removeMedia(idx)}
                                    aria-label="Remove media"
                                >
                                    <FaTimes size={14} />
                                </button>

                                {/* filename under preview */}
                                <small className="file-name d-block mt-1 text-truncate" title={file?.name}>
                                    {file?.name}
                                </small>
                            </div>
                        );
                    })}

                </div>
            </div>

        )
    }

    return (
        <div className="listingSingleblock mb-4" id="reviews">
            <div className="SingleblockHeader">
                <Link
                    data-bs-toggle="collapse"
                    data-parent="#review"
                    data-bs-target="#review"
                    aria-controls="review"
                    href="#"
                    aria-expanded="false"
                    className="collapsed"
                >
                    <h4 className="listingcollapseTitle">Reviews</h4>
                </Link>
            </div>

            <div id="review" className="panel-collapse collapse show">
                <div className="card-body p-4 pt-2">
                    <div className="allreviewsWrapper">
                        {/* Average Rating Section */}
                        <div className="average-rating-section mb-6 p-5 bg-gradient-to-r from-blue-50 to-gray-50 rounded-xl border border-gray-200">
                            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                                <div className="text-center md:text-left">
                                    <div className="flex items-center gap-2 mb-2">
                                        <h2 className="text-4xl font-bold" style={{ color: getStarColor(averageRating) }}>
                                            {averageRating.toFixed(1)}★
                                        </h2>
                                        <span className="text-gray-600 text-lg">/ 5.0</span>
                                    </div>
                                    {/* <div className="flex items-center gap-1 mb-3">
                                        {renderAverageStars(averageRating)}
                                    </div> */}
                                    <p className="text-gray-600">
                                        Based on <span className="font-semibold">{reviews.length}</span> {reviews.length === 1 ? 'review' : 'reviews'}
                                    </p>
                                </div>
                                
                                {/* <div className="rating-distribution w-full md:w-auto min-w-[250px]">
                                    <h6 className="font-semibold text-gray-700 mb-3 text-center md:text-left">Rating Distribution</h6>
                                    <div className="space-y-2">
                                        {[5, 4, 3, 2, 1].map((star) => {
                                            const count = reviews.filter(r => Math.round(r.rating || 0) === star).length;
                                            const percentage = reviews.length > 0 ? (count / reviews.length) * 100 : 0;
                                            
                                            // Get color for this star rating
                                            let barColor = '#22c55e'; // Default green for 5 stars
                                            switch (star) {
                                                case 5: barColor = '#22c55e'; break; // Green
                                                case 4: barColor = '#84cc16'; break; // Lime
                                                case 3: barColor = '#eab308'; break; // Yellow
                                                case 2: barColor = '#f97316'; break; // Orange
                                                case 1: barColor = '#ef4444'; break; // Red
                                            }
                                            
                                            return (
                                                <div key={star} className="flex items-center gap-2">
                                                    <span className="text-sm text-gray-600 w-8">{star}★</span>
                                                    <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                                                        <div 
                                                            className="h-full rounded-full transition-all duration-500"
                                                            style={{ 
                                                                width: `${percentage}%`,
                                                                backgroundColor: barColor 
                                                            }}
                                                        />
                                                    </div>
                                                    <span className="text-sm text-gray-600 w-10 text-right">
                                                        {count} ({percentage.toFixed(0)}%)
                                                    </span>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div> */}
                            </div>
                        </div>

                        {/* Reviews List */}
                        <div className="allreviewsLists mb-8">
                            {reviews.length > 0 ? (
                                reviews.map((review, index) => {
                                    const reviewRating = review.rating || 0;
                                    const badgeColors = getRatingBadgeColor(reviewRating);
                                    
                                    return (
                                        <div key={index} className="singlereviews border-b border-gray-200 pb-8 mb-8 last:border-b-0 last:mb-0 last:pb-4 mt-4">
                                            <div className="reviewerMessage">
                                                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                                                    <div className="reviewerInfo flex-1">
                                                        <div className="d-flex align-items-start justify-content-between gap-3 mb-3">
                                                            <div className="reviewerInfo">
                                                                <h6 className="mb-0">{review.userName}</h6>
                                                                <p className="text-md mb-0">Posted on {new Date(review.createdDate).toLocaleDateString("en-US", {
                                                                    year: "numeric",
                                                                    month: "short",
                                                                    day: "numeric",
                                                                })}</p>
                                                            </div>
                                                            <div className="reviewsFlexlast">
                                                                <div className="d-flex align-items-center justify-content-start gap-2">
                                                                    <div className="d-flex align-items-center gap-1">
                                                                        {renderColoredStars(reviewRating, 18)}
                                                                    </div>
                                                                    <span 
                                                                        className="ms-2 text-sm font-semibold px-2 py-1 rounded-full"
                                                                        style={{
                                                                            backgroundColor: badgeColors.bg,
                                                                            color: badgeColors.text,
                                                                            border: `1px solid ${badgeColors.border}`
                                                                        }}
                                                                    >
                                                                        {reviewRating.toFixed(1)}
                                                                    </span>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="messageDescription mb-4">
                                                    <p className="text-gray-800 leading-relaxed text-base">{review.description}</p>
                                                </div>

                                                {review.mediaFilesBase64 && review.mediaFilesBase64.length > 0 && (
                                                    <div className="reviewMedia d-flex flex-wrap gap-3 mb-3">
                                                        {review.mediaFilesBase64.map((file: string, index: number) => {
                                                            const lower = file.toLowerCase();
                                                            const isVideo =
                                                                lower.endsWith(".mp4") ||
                                                                lower.startsWith("data:video");

                                                            return (
                                                                <div key={index} className="media-preview">
                                                                    {isVideo ? (
                                                                        <video
                                                                            src={file}
                                                                            controls
                                                                            className="rounded"
                                                                            style={{
                                                                                width: "380px",
                                                                                height: "250px",
                                                                                objectFit: "cover"
                                                                            }}
                                                                        />
                                                                    ) : (
                                                                        <Image
                                                                            src={file}
                                                                            alt={`review-media-${index}`}
                                                                            width={380}
                                                                            height={250}
                                                                            className="rounded"
                                                                            style={{ objectFit: "cover" }}
                                                                        />
                                                                    )}
                                                                </div>
                                                            );
                                                        })}
                                                    </div>
                                                )}

                                                {review.getReviewReplyDto && (
                                                    <div className="replyReviews mt-6 p-5 bg-blue-50 rounded-xl border border-blue-200">
                                                        <div className="flex items-start gap-4">
                                                            <div className="flex-shrink-0">
                                                                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                                                                    <span className="text-blue-600 font-bold text-sm">BO</span>
                                                                </div>
                                                            </div>
                                                            <div className="flex-1">
                                                                <div className="flex flex-wrap items-center gap-2 mb-2">
                                                                    <h6 className="font-semibold text-gray-900 text-base mb-0">
                                                                        {review.getReviewReplyDto.responderName}
                                                                    </h6>
                                                                    <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full font-medium">
                                                                        Business Owner
                                                                    </span>
                                                                </div>
                                                                <p className="text-sm text-gray-600 mb-3">
                                                                    Replied {new Date(review.getReviewReplyDto.createdDate).toLocaleDateString("en-US", {
                                                                        year: "numeric",
                                                                        month: "short",
                                                                        day: "numeric",
                                                                    })}
                                                                </p>
                                                                <div className="messageDescription">
                                                                    <p className="text-gray-800 text-base">{review.getReviewReplyDto.replyText}</p>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    );
                                })
                            ) : (
                                <div className="text-center py-12">
                                    <p className="text-gray-500 text-lg">No reviews yet. Be the first to share your experience!</p>
                                </div>
                            )}
                        </div>

                        <div className="reviewssubmition mt-2">
                            <div className="formRow">
                                <div className="row align-items-start gx-xl-3 gx-lg-3">
                                    <div className="col-xl-6 col-lg-6 col-md-12">
                                        <div className="form-group form-border">
                                            <label className="lableTitle">Select Rating<span style={{ color: 'red' }}>*</span></label>
                                            <div className="selects">
                                                <Select
                                                    placeholder="Select Rating"
                                                    className="location form-control"
                                                    options={options}
                                                    value={rating}
                                                    onChange={setRating}
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="col-xl-12 col-lg-12 col-md-12">
                                        <div className="form-group form-border">
                                             <label className="lableTitle">Message<span style={{ color: 'red' }}>*</span></label>
                                            <textarea
                                                className="form-control border"
                                                placeholder="Leave Review Message"
                                                style={{ minHeight: '120px', resize: 'vertical' }}
                                                value={description}
                                                onChange={(e) => setDescription(e.target.value)}
                                            />
                                        </div>
                                    </div>

                                    <div className="col-xl-12 col-lg-12 col-md-12">
                                        <div className="form-group form-border">
                                            <label className="lableTitle">Upload Images/Videos</label>
                                            <div className="d-flex align-items-center gap-3">
                                                <div className="flex-grow-1">
                                                    <div className="custom-file">
                                                        <input
                                                            ref={fileInputRef}
                                                            type="file"
                                                            id="multiMediaUpload"
                                                            className="custom-file-input d-none"
                                                            multiple
                                                            accept="image/*,video/*"
                                                            disabled={mediaFiles.length >= 10}
                                                            onChange={handleFileSelect}
                                                        />
                                                        <label htmlFor="multiMediaUpload" className="btn btn-outline-secondary w-100 text-start" style={{ cursor: mediaFiles.length >= 10 ? 'not-allowed' : 'pointer' }}>
                                                            {mediaFiles.length > 0 ? `Add More Media (${mediaFiles.length}/10)` : 'Choose Media'}
                                                        </label>
                                                    </div>
                                                </div>
                                            </div>
                                            <small className="text-muted d-block mt-1">
                                                Max 10 files, 50MB each. Supported: JPG, PNG, GIF, MP4, MOV, AVI
                                            </small>
                                        </div>

                                        <MediaPreviewGrid previews={mediaPreviews} files={mediaFiles} />
                                    </div>

                                    <div className="col-xl-12 col-lg-12 col-md-12 mt-3">
                                        <button
                                            type="button"
                                            className="btn btn-primary fw-medium px-5"
                                            disabled={isUploading}
                                            onClick={async () => {
                                                const activity = {
                                                    sessionId: generateSessionId(),
                                                    userId: userDetails?.id || 'guest',
                                                    route: typeof window !== 'undefined' ? window.location.pathname : '/',
                                                    activityType: 'button_click',
                                                    activityDetails: { button: 'Submit Review' },
                                                }

                                                try {
                                                    await CreateUserActivityLog(activity)
                                                } catch (err) {
                                                    console.error('Failed to log activity', err)
                                                }

                                                handleSubmit()
                                            }}
                                        >
                                            {isUploading ? (
                                                <>
                                                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                                    Uploading...
                                                </>
                                            ) : (
                                                'Submit Review'
                                            )}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}