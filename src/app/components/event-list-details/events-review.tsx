'use client'
import React, { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import dynamic from 'next/dynamic'
import { FaStar } from 'react-icons/fa6'

const Select = dynamic(() => import('react-select'), { ssr: false });

const initialReviews = [
    {
        id: 1,
        name: 'Claire H. Jeter',
        avatar: '/img/team-6.jpg',
        date: '26 Feb 2024',
        rating: 5,
        message:
            "Usually, we prefer the real thing, wine without sulfur based preservatives, real butter, not margarine, and so we'd like our layouts and designs to be.",
        reply: {
            name: 'Jack M Kerry',
            avatar: '/img/team-4.jpg',
            date: '26 Feb 2024',
            message:
                "Usually, we prefer the real thing, wine without sulfur based preservatives, real butter, not margarine, and so we'd like our layouts and designs to be.",
        },
    },
    {
        id: 2,
        name: 'Carl M. Gibson',
        avatar: '/img/team-7.jpg',
        date: '28 Feb 2024',
        rating: 4,
        message:
            'Usually, we prefer the real thing, wine without sulfur based preservatives, real butter, not margarine, and so we\'d like our layouts.',
    },
];

const ratingOptions = [
    { value: 1, label: '1 Star - Very Poor' },
    { value: 2, label: '2 Star - Poor' },
    { value: 3, label: '3 Star - Medium' },
    { value: 4, label: '4 Star - Very Good' },
    { value: 5, label: '5 Star - Excellent' },
];

export default function Reviews() {
    const [reviews, setReviews] = useState(initialReviews);
    const [formData, setFormData] = useState<{
        email: string;
        rating: RatingOption | null;
        title: string;
        message: string;
    }>({
        email: '',
        rating: null,
        title: '',
        message: '',
    });

    type RatingOption = {
        value: number;
        label: string;
    };
    const handleInputChange = (e: any) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleRatingChange = (selected: any) => {
        setFormData({ ...formData, rating: selected });
    };
    const formatDate = (dateStr: string): string => {
        const [day, month, year] = dateStr.split('/');
        const date = new Date(Number(year), Number(month) - 1, Number(day));
        return date.toLocaleDateString('en-GB', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
        });
    };


    const handleSubmit = () => {
        if (!formData.email || !formData.message || !formData.rating) return;

        const newReview = {
            id: Date.now(),
            name: formData.email.split('@')[0],
            avatar: '/img/team-2.jpg',
            date: new Date().toLocaleDateString('en-GB'),
            rating: formData.rating.value,
            message: formData.message,
        };

        setReviews([newReview, ...reviews]);

        // Clear form
        setFormData({
            email: '',
            rating: null,
            title: '',
            message: '',
        });
    };

    return (
        <div className="listingSingleblock mb-4" id="reviews">
            <div className="SingleblockHeader">
                <Link
                    data-bs-toggle="collapse"
                    data-parent="#review"
                    data-bs-target="#review"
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
                        <div className="reviewsTitle d-flex flex-column mb-3">
                            <h5>{reviews.length} Reviews</h5>
                        </div>

                        <div className="allreviewsLists mb-4">
                            {reviews.map((review) => (
                                <div key={review.id} className="singlereviews mb-4">
                                    <div className="d-flex align-items-start justify-content-between flex-sm-wrap flex-wrap gap-3">
                                        <div className="reviewerThumb">
                                            <div className="square--60 circle overflow-hidden">
                                                <Image
                                                    src={review.avatar}
                                                    width={0}
                                                    height={0}
                                                    sizes="100vw"
                                                    style={{ width: '100%', height: '100%' }}
                                                    className="img-fluid circle"
                                                    alt="Reviewer Thumb"
                                                />
                                            </div>
                                        </div>
                                        <div className="reviewerMessage">
                                            <div className="d-flex align-items-start justify-content-between gap-3 mb-3">
                                                <div className="reviewerInfo">
                                                    <h6 className="mb-0">{review.name}</h6>
                                                    <p className="text-md mb-0">Posted on {review.date}</p>
                                                </div>
                                                <div className="reviewsFlexlast">
                                                    <div className="d-flex align-items-center justify-content-start gap-1">
                                                        {[...Array(5)].map((_, i) => (
                                                            <span key={i}>
                                                                <FaStar
                                                                    className={`text-sm ${i < review.rating
                                                                        ? 'text-warning active'
                                                                        : 'text-muted disabled'
                                                                        }`}
                                                                />
                                                            </span>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="messageDescription">
                                                <p>{review.message}</p>
                                            </div>
                                        </div>
                                    </div>

                                    {review.reply && (
                                        <div className="replyReviews">
                                            <div className="d-flex align-items-start justify-content-between flex-sm-wrap flex-wrap gap-3">
                                                <div className="reviewerThumb">
                                                    <div className="square--60 circle overflow-hidden">
                                                        <Image
                                                            src={review.reply.avatar}
                                                            width={0}
                                                            height={0}
                                                            sizes="100vw"
                                                            style={{ width: '100%', height: '100%' }}
                                                            className="img-fluid circle"
                                                            alt="Reviewer Thumb"
                                                        />
                                                    </div>
                                                </div>
                                                <div className="reviewerMessage">
                                                    <div className="d-flex align-items-start justify-content-between gap-3 mb-3">
                                                        <div className="reviewerInfo">
                                                            <h6 className="mb-0">{review.reply.name}</h6>
                                                            <p className="text-md mb-0">Posted on {formatDate(review.reply.date)}</p>
                                                        </div>
                                                    </div>
                                                    <div className="messageDescription">
                                                        <p>{review.reply.message}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>

                        <div className="reviewssubmition">
                            <div className="formRow">
                                <div className="row align-items-start gx-xl-3 gx-lg-3">
                                    <div className="col-xl-6 col-lg-6 col-md-12">
                                        <div className="form-group form-border">
                                            <input
                                                type="email"
                                                name="email"
                                                className="form-control border"
                                                placeholder="your@example.com"
                                                value={formData.email}
                                                onChange={handleInputChange}
                                            />
                                        </div>
                                    </div>
                                    <div className="col-xl-6 col-lg-6 col-md-12">
                                        <div className="form-group form-border">
                                            <Select
                                                placeholder="Select Rating"
                                                options={ratingOptions}
                                                value={formData.rating}
                                                onChange={handleRatingChange}
                                                className="categories form-control"
                                            />
                                        </div>
                                    </div>
                                    <div className="col-xl-12 col-lg-12 col-md-12">
                                        <div className="form-group form-border">
                                            <input
                                                type="text"
                                                name="title"
                                                className="form-control border"
                                                placeholder="Review title"
                                                value={formData.title}
                                                onChange={handleInputChange}
                                            />
                                        </div>
                                    </div>
                                    <div className="col-xl-12 col-lg-12 col-md-12">
                                        <div className="form-group form-border">
                                            <textarea
                                                name="message"
                                                className="form-control border"
                                                placeholder="Leave Review Message"
                                                style={{ height: '120px' }}
                                                value={formData.message}
                                                onChange={handleInputChange}
                                            ></textarea>
                                        </div>
                                    </div>
                                    <div className="col-xl-12 col-lg-12 col-md-12">
                                        <button
                                            type="button"
                                            onClick={handleSubmit}
                                            className="btn btn-primary fw-medium px-5"
                                        >
                                            Submit Review
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
