'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import dynamic from 'next/dynamic'
import { FaStar } from 'react-icons/fa6'
import { CreateReview, getReview } from '@/app/services/admin-services'
import SweetAlertService from '@/app/services/SweetAlertService'
import { generateSessionId, logActivity } from '@/utils/activityLogger'
import { CreateUserActivityLog } from '@/app/services/endUser-services'
import { useRouter } from 'next/navigation'
// import { useRouter } from 'next/router';

const Select = dynamic(() => import('react-select'), { ssr: false })

export default function Reviews({ businessId }: { businessId: string }) {
    const router = useRouter();
    const [reviews, setReviews] = useState<any[]>([]);
    const [email, setEmail] = useState('');
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [rating, setRating] = useState<any>(null);


    const options = [
        { value: '1', label: '1 Star - Very Poor' },
        { value: '2', label: '2 Star - Poor' },
        { value: '3', label: '3 Star - Medium' },
        { value: '4', label: '4 Star - Very Good' },
        { value: '5', label: '5 Star - Excellent' },
    ];

    const [userDetails, setUserDetails] = useState<any>(null);

    useEffect(() => {
        const storedDetails = localStorage.getItem('UserDetails');
        if (storedDetails) {
            const parsedDetails = JSON.parse(storedDetails);
            setUserDetails(parsedDetails);
        }
    }, []);
    useEffect(() => {
        if (businessId) fetchReviews();
    }, [businessId]);

    const fetchReviews = async () => {
        try {
            const res = await getReview(businessId);
            if (res?.isSuccessful) {
                setReviews(res.data);
            }
        } catch (err) {
            console.error('Error fetching reviews:', err);
        }
    };

    const handleSubmit = async () => {
        if (!userDetails) {
            // Redirect to login if user is not logged in
            router.push('/login');
            return;
        }

        if (!description || !rating?.value) {
            SweetAlertService.info({ message: 'Please fill all required fields.' });
            return;
        }

        const reviewPayload = {
            userId: userDetails.id,
            businessId,
            description,
            ratting: parseInt(rating.value), // Note: "ratting" might be a typo for "rating"
        };

        try {
            await CreateReview(reviewPayload);
            fetchReviews(); // Refresh list
            setEmail('');
            setTitle('');
            setDescription('');
            setRating(null);
            // alert('Review submitted successfully!');
            SweetAlertService.success({ message: 'Review submitted successfully!' });
        } catch (err) {
            SweetAlertService.error('Something went wrong while submitting the review.');
            console.error('Error submitting review:', err);
        }
    };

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
                        {/* <div className="reviewsTitle d-flex flex-column mb-3">
                            <h5>{reviews.length.toString().padStart(2, '0')} Reviews</h5>
                        </div> */}

                        <div className="allreviewsLists mb-4">
                            {reviews.length > 0 ? (
                                reviews.map((review, index) => (
                                    <div key={index} className="singlereviews d-flex align-items-start justify-content-between flex-sm-wrap flex-wrap gap-3 mb-4">
                                        {/* <div className="reviewerThumb">
                                            <div className="square--60 circle overflow-hidden">
                                                <Image src='/img/team-6.jpg' width={0} height={0} sizes='100vw' style={{ width: '100%', height: '100%' }} className="img-fluid circle" alt="Reviewer Thumb" />
                                            </div>
                                        </div> */}
                                        <div className="reviewerMessage">
                                            <div className="d-flex align-items-start justify-content-between gap-3 mb-3">
                                                <div className="reviewerInfo">
                                                    <h6 className="mb-0">{review.userName}</h6>
                                                    <p className="text-md mb-0">
                                                        Posted {new Date(review.createdDate).toLocaleDateString("en-US", {
                                                            year: "numeric",
                                                            month: "short",
                                                            day: "numeric",
                                                        })}
                                                    </p>
                                                </div>
                                                <div className="reviewsFlexlast">
                                                    <div className="d-flex align-items-center gap-1">
                                                        {[...Array(5)].map((_, i) => (
                                                            <FaStar key={i} className={`text-sm ${i < review.rating ? 'text-warning' : 'text-muted'}`} />
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="messageDescription">
                                                <p>{review.description}</p>
                                            </div>
                                            {/* ====== Reply Section (if exists) ====== */}
                                            {review.getReviewReplyDto && (
                                                <div className="replyReviews mt-3">
                                                    <div className="d-flex align-items-start justify-content-between flex-sm-wrap flex-wrap gap-3">
                                                        {/* <div className="reviewerThumb">
                                                            <div className="square--60 circle overflow-hidden">
                                                                <Image src='/img/team-4.jpg' width={0} height={0} sizes='100vw' style={{ width: '100%', height: '100%' }} className="img-fluid circle" alt="Responder Thumb" />
                                                            </div>
                                                        </div> */}
                                                        <div className="reviewerMessage">
                                                            <div className="d-flex align-items-start justify-content-between gap-3 mb-2">
                                                                <div className="reviewerInfo">
                                                                    <h6 className="mb-0"><span>{review?.getReviewReplyDto?.responderName}</span> Business Owner</h6>
                                                                    <p className="text-md mb-0">
                                                                        Replied  {new Date(review?.getReviewReplyDto?.createdDate).toLocaleDateString("en-US", {
                                                                            year: "numeric",
                                                                            month: "short",
                                                                            day: "numeric",
                                                                        })}
                                                                    </p>
                                                                </div>
                                                            </div>
                                                            <div className="messageDescription">
                                                                <p>{review?.getReviewReplyDto?.replyText}</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                ))
                            ) : (
                                <p>No reviews yet.</p>
                            )}
                        </div>

                        <div className="reviewssubmition">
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
                                                    className="categories form-control"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-xl-12 col-lg-12 col-md-12">
                                        <div className="form-group form-border">
                                            <textarea
                                                className="form-control border"
                                                placeholder="Leave Review Message"
                                                style={{ height: '120px' }}
                                                value={description}
                                                onChange={(e) => setDescription(e.target.value)}
                                            ></textarea>
                                        </div>
                                    </div>
                                    <div className="col-xl-12 col-lg-12 col-md-12">
                                        <button
                                            type="button"
                                            className="btn btn-primary fw-medium px-5"


                                            onClick={async () => {
                                                const activity = {
                                                    sessionId: generateSessionId(),
                                                    userId: userDetails?.id || "guest",
                                                    route: window.location.pathname,
                                                    activityType: "button_click",
                                                    activityDetails: { button: "Submit Review" },
                                                };

                                                try {
                                                    await CreateUserActivityLog(activity);
                                                    console.log("Activity logged successfully");
                                                } catch (err) {
                                                    console.error("Failed to log activity", err);
                                                }

                                                handleSubmit(); // still submit your review
                                            }}
                                        >
                                            Submit Review
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div >
        </div >
    );
}
