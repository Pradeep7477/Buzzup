'use client'

import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import { FaStar, FaTimes, FaPlay, FaVideo } from 'react-icons/fa'
import { CreateReview, getReview } from '@/app/services/admin-services'
import SweetAlertService from '@/app/services/SweetAlertService'
import { generateSessionId } from '@/utils/activityLogger'
import { CreateUserActivityLog } from '@/app/services/endUser-services'
import { useRouter } from 'next/navigation'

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
            const isValidSize = file.size <= 50 * 1024 * 1024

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
                rating: parseInt(rating.value, 10), // changed field to `rating` for clarity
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
                                    <source src={url} />
                                    Your browser does not support the video tag.
                                </video>
                                <div className="media-play-overlay" aria-hidden>
                                    <FaPlay />
                                </div>
                            </div>
                        ) : (
                            <div className="media-item-inner">
                                <img src={url} alt={`review-media-${i}`} className="media-image" />
                            </div>
                        )}
                    </div>
                ))}
                <style jsx>{`
                    .media-grid {
                        display: grid;
                        grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
                    }
                    .media-item {
                        height: 220px;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                    }
                    .media-item-inner {
                        width: 100%;
                        height: 100%;
                        position: relative;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        overflow: hidden;
                        background: #fff;
                    }
                    .media-image, .media-video {
                        width: 100%;
                        height: 100%;
                        object-fit: contain;
                        max-height: 100%;
                    }
                    .media-play-overlay {
                        position: absolute;
                        inset: 0;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        pointer-events: none;
                        color: rgba(255,255,255,0.95);
                        font-size: 22px;
                        background: linear-gradient(180deg, rgba(0,0,0,0.07) 0%, rgba(0,0,0,0.0) 40%);
                    }
                    @media (max-width: 640px) {
                        .media-item { height: 180px; }
                    }
                `}</style>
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
                <div className="preview-grid">
                    {previews.map((p, idx) => (
                        <div className="preview-item" key={idx}>
                            <div className="preview-inner">
                                {isVideoFile(files[idx]) ? (
                                    <>
                                        <video className="preview-video" muted playsInline>
                                            <source src={p} type={files[idx].type} />
                                        </video>
                                        <div className="preview-badge">
                                            <FaVideo />
                                            <span>Video</span>
                                        </div>
                                    </>
                                ) : (
                                    <img src={p} alt={`preview-${idx}`} className="preview-image" />
                                )}
                                <button className="remove-btn" onClick={() => removeMedia(idx)} aria-label="Remove media">
                                    <FaTimes size={12} />
                                </button>
                            </div>
                            <small className="file-name" title={files[idx].name}>
                                {files[idx].name}
                            </small>
                        </div>
                    ))}
                </div>

                <style jsx>{`
                    .preview-grid {
                        display: grid;
                        grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
                        gap: 8px;
                        align-items: start;
                    }
                    .preview-item { width: 100%; }
                    .preview-inner {
                        position: relative;
                        width: 100%;
                        height: 100px;
                        background: #f7f7f7;
                        border-radius: 8px;
                        overflow: hidden;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                    }
                    .preview-image, .preview-video {
                        width: 100%;
                        height: 100%;
                        object-fit: cover;
                    }
                    .remove-btn {
                        position: absolute;
                        top: 6px;
                        right: 6px;
                        background: rgba(0,0,0,0.6);
                        color: #fff;
                        border: none;
                        padding: 6px;
                        border-radius: 50%;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                    }
                    .preview-badge {
                        position: absolute;
                        left: 6px;
                        bottom: 6px;
                        background: rgba(0,0,0,0.6);
                        color: #fff;
                        padding: 4px 6px;
                        border-radius: 6px;
                        display: flex;
                        gap: 6px;
                        align-items: center;
                        font-size: 12px;
                    }
                    .file-name {
                        display: block;
                        margin-top: 6px;
                        font-size: 12px;
                        color: #444;
                        white-space: nowrap;
                        overflow: hidden;
                        text-overflow: ellipsis;
                    }
                    @media (max-width: 640px) {
                        .preview-inner { height: 84px; }
                    }
                `}</style>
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
                        {/* Reviews List */}
                        <div className="allreviewsLists mb-8">
                            {reviews.length > 0 ? (
                                reviews.map((review, index) => (
                                    <div key={index} className="singlereviews border-b border-gray-200 pb-8 mb-8 last:border-b-0 last:mb-0 last:pb-4">
                                        <div className="reviewerMessage">
                                            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                                                <div className="reviewerInfo flex-1">
                                                    <div className="flex items-center gap-3 mb-2">
                                                        <h6 className="font-bold text-gray-900 text-lg mb-0">{review.userName}</h6>
                                                        <div className="flex items-center gap-1">
                                                            {[...Array(5)].map((_, i) => (
                                                                <FaStar key={i} className={`text-base ${i < (review.rating ?? review.ratting ?? 0) ? 'text-yellow-400' : 'text-gray-300'}`} />
                                                            ))}
                                                        </div>
                                                    </div>
                                                    <p className="text-sm text-gray-600 mb-0">
                                                        Posted {new Date(review.createdDate).toLocaleDateString("en-US", {
                                                            year: "numeric",
                                                            month: "short",
                                                            day: "numeric",
                                                        })}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="messageDescription mb-4">
                                                <p className="text-gray-800 leading-relaxed text-base">{review.description}</p>
                                            </div>

                                            {review.mediaFilesBase64 && review.mediaFilesBase64.length > 0 && (
                                                <MediaGrid mediaUrls={review.mediaFilesBase64} />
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
                                ))
                            ) : (
                                <div className="text-center py-12">
                                    <div className="text-gray-300 mb-4">
                                        <FaStar size={64} />
                                    </div>
                                    <p className="text-gray-500 text-lg">No reviews yet. Be the first to share your experience!</p>
                                </div>
                            )}
                        </div>

                        <div className="reviewssubmition mt-2">
                            <div className="formRow">
                                <div className="row align-items-start gx-xl-3 gx-lg-3">
                                    <div className="col-xl-6 col-lg-6 col-md-12">
                                        <div className="form-group form-border">
                                            <div className="position-relative">
                                                <Select
                                                    placeholder="Select Rating"
                                                    options={options}
                                                    value={rating}
                                                    onChange={setRating}
                                                    classNamePrefix="react-select"
                                                    styles={{
                                                        menuPortal: (base) => ({ ...base, zIndex: 9999 })
                                                    }}
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="col-xl-12 col-lg-12 col-md-12">
                                        <div className="form-group form-border">
                                            {/* Giving fixed min-height avoids the page jumping as previews appear */}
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

            <style jsx>{`
    /* FIX VIDEO SHAKING */
    .media-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
        gap: 12px;
    }

    /* give fixed stable height */
    .media-item {
        height: 220px !important;
        flex-shrink: 0;
    }

    .media-item-inner {
        height: 100%;
        width: 100%;
        position: relative;
        overflow: hidden;
    }

    .media-video,
    .media-image {
        height: 100%;
        width: 100%;
        object-fit: cover; /* prevents layout shift */
    }

    @media (max-width: 640px) {
        .media-item {
            height: 180px !important;
        }
    }
`}</style>

        </div>
    )
}
