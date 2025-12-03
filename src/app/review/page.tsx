'use client'
import React, { Suspense, useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'

import AdminNavbar from '../components/navbar/admin-navbar'
import AdminSidebar from '../components/admin/admin-sidebar'
import BackToTop from '../components/back-to-top'

import { getReview } from '../services/admin-services'

import { BsArrowRight, BsReply, BsStarFill, BsStarHalf, BsX } from 'react-icons/bs'
import { FaHeart } from 'react-icons/fa6'
import { useRouter, useSearchParams } from 'next/navigation';
import { CreateReviewReply } from '../services/admin-services'
import SweetAlertService from '../services/SweetAlertService'
import { message } from '../data/data'
// at the top of your file
declare var bootstrap: any;

interface Review {
    id: string;
    businessId: string;
    userId: string;
    userName: string;
    description: string;
    rating: number;
    mediaFilesBase64?: string[];
}

export default function ReviewListbyBusinessId() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <BusinessReviewList />
        </Suspense>
    );
}

function BusinessReviewList() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const businessId = searchParams.get('id');
    const [reviewList, setReviewList] = useState<Review[]>([]);
    const [loading, setLoading] = useState(true);

    const [selectedReviewId, setSelectedReviewId] = useState<string | null>(null);
    const [replyText, setReplyText] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [userDetails, setUserDetails] = useState<any>(null);
    useEffect(() => {
        const storedDetails = localStorage.getItem('UserDetails');
        if (storedDetails) {
            const parsedDetails = JSON.parse(storedDetails);
            setUserDetails(parsedDetails);
        }
    }, []);
    useEffect(() => {
        if (!businessId) return;
        const fetchData = async () => {
            try {
                setLoading(true);
                const response = await getReview(businessId as string);
                if (response?.isSuccessful && response.data) {
                    setReviewList(response.data);
                }
            } catch (error) {
                console.error('Error fetching reviews:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [businessId]);

    const renderStars = (rating: number) => {
        const stars = [];
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 !== 0;

        for (let i = 0; i < fullStars; i++) {
            stars.push(<BsStarFill key={`full-${i}`} className="me-1" />);
        }

        if (hasHalfStar) {
            stars.push(<BsStarHalf key="half" className="me-1" />);
        }

        // Fill remaining stars if needed (empty stars)
        const remainingStars = 5 - stars.length;
        for (let i = 0; i < remainingStars; i++) {
            stars.push(<BsStarFill key={`empty-${i}`} className="me-1 text-muted" />);
        }

        return stars;
    };


    const handleReplySubmit = async () => {
        if (!selectedReviewId || !replyText.trim()) return;

        try {
            setSubmitting(true);

            const payload = {
                reviewId: selectedReviewId,
                responderId: userDetails.id, // you may fetch from logged-in user
                replyText: replyText.trim(),
            };

            const response = await CreateReviewReply(payload);

            if (response?.isSuccessful) {
                // alert("Reply submitted successfully!");
                SweetAlertService.success({ message: response?.messageDetail?.message || "Reply submitted successfully!" })
                setReplyText("");
                setSelectedReviewId(null);

                // close modal manually (Bootstrap 5 way)
                const modal = document.getElementById("replyModal");
                if (modal) {
                    const modalInstance = bootstrap.Modal.getInstance(modal)
                        || new bootstrap.Modal(modal); // fallback
                    modalInstance.hide();
                }
                // optionally refresh reviews
                // fetchData();
            } else {
                SweetAlertService.failed({
                    message: response?.messageDetail?.message || "Failed to send reply",
                    data: { message: response?.messageDetail?.message || "Failed to send reply" }
                })

            }
        } catch (err: any) {
            console.error("Error submitting reply:", err);
            SweetAlertService.failed({
                message: err?.error?.messageDetail?.message || "Error submitting reply",
                data: { message: err?.error?.messageDetail?.message || "Error submitting reply" }
            })
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <>
            <AdminNavbar />

            <section className="p-0">
                <div className="container-fluid p-0">
                    <div className="row user-dashboard g-0">
                        <AdminSidebar />
                        <div className="col-xl-10 col-lg-9 col-md-12 pt-lg-0 pt-5">
                            <div className="user-dashboard-box bg-light">

                                <div className="dashHeader p-xl-5 p-4 pb-xl-0 pb-0 py-lg-0 py-5">
                                    <h2 className="fw-medium mb-0">All Reviews</h2>
                                </div>

                                <div className="dashCaption p-xl-5 p-3 p-md-4">
                                    <div className="row align-items-start g-4 mb-lg-5 mb-4">
                                        <div className="col-xl-12 col-lg-12 col-md-12">
                                            <div className="card rounded-3 shadow-sm">
                                                <div className="card-header px-4 py-3">
                                                    <h4 className="m-0">Reviews</h4>
                                                </div>
                                                <div className="card-body p-0">
                                                    {loading ? (
                                                        <div className="text-center p-4">Loading reviews...</div>
                                                    ) : reviewList.length === 0 ? (
                                                        <div className="text-center p-4">No reviews found</div>
                                                    ) : (
                                                        <ul className="dashboardListgroup hovereffect">
                                                            {reviewList.map((item: Review) => {
                                                                // Create a simple avatar from the user's initials
                                                                const initials = item.userName.charAt(0).toUpperCase();
                                                                const avatarColor = `hsl(${Math.floor(Math.random() * 360)}, 70%, 50%)`;

                                                                return (
                                                                    <li key={item.id}>
                                                                        <div className="singleReviewswrap">
                                                                            <div className="singlereviews">
                                                                                <div className="reviewerAvatar">
                                                                                    <figure className="m-0">
                                                                                        <div
                                                                                            className="img-fluid circle avatar-xl d-flex align-items-center justify-content-center"
                                                                                            style={{
                                                                                                backgroundColor: avatarColor,
                                                                                                color: 'white',
                                                                                                width: '80px',
                                                                                                height: '80px',
                                                                                                fontSize: '24px',
                                                                                                fontWeight: 'bold'
                                                                                            }}
                                                                                        >
                                                                                            {initials}
                                                                                        </div>
                                                                                    </figure>
                                                                                </div>

                                                                                <div className="reviewsInfo">
                                                                                    <div className="reviewssupper d-flex align-items-center justify-content-between flex-wrap gap-2 mb-2">
                                                                                        <div className="reviewsExtopper">
                                                                                            <div className="reviewrHeadline d-flex align-items-center justify-content-start gap-2">
                                                                                                <h6 className="messageuserTitle">{item.userName}</h6> On <Link href="#" className="fw-medium text-primary">Business</Link>
                                                                                            </div>
                                                                                            <div className="postedDate">
                                                                                                <span className="text-md">Posted review</span>
                                                                                            </div>
                                                                                        </div>
                                                                                        <div className="flxLast">
                                                                                            <div className="reviewsStar">
                                                                                                {renderStars(item.rating)}
                                                                                            </div>
                                                                                        </div>
                                                                                    </div>
                                                                                    <div className="reviewsBody">
                                                                                        <div className="reviewDescription d-block mb-3">
                                                                                            <p className="m-0">{item.description}</p>
                                                                                        </div>
                                                                                        {item.mediaFilesBase64 && item.mediaFilesBase64.length > 0 && (
                                                                                            <div className="reviewMedia d-flex flex-wrap gap-3 mb-3">

                                                                                                {item.mediaFilesBase64.map((file, index) => {
                                                                                                    const isVideo = file.toLowerCase().endsWith(".mp4");

                                                                                                    return (
                                                                                                        <div key={index} className="media-preview">
                                                                                                            {isVideo ? (
                                                                                                                <video
                                                                                                                    src={file}
                                                                                                                    controls
                                                                                                                    className="rounded"
                                                                                                                    style={{ width: "150px", height: "150px", objectFit: "cover" }}
                                                                                                                />
                                                                                                            ) : (
                                                                                                                <Image
                                                                                                                    src={file}
                                                                                                                    alt="review-media"
                                                                                                                    width={150}
                                                                                                                    height={150}
                                                                                                                    className="rounded"
                                                                                                                    style={{ objectFit: "cover" }}
                                                                                                                />
                                                                                                            )}
                                                                                                        </div>
                                                                                                    );
                                                                                                })}

                                                                                            </div>
                                                                                        )}

                                                                                        <div className="reviewreply">
                                                                                            <button type="button" className="btn btn-sm fw-medium btn-light-primary rounded-pill" onClick={() => setSelectedReviewId(item.id)} data-bs-toggle="modal" data-bs-target="#replyModal">
                                                                                                <BsReply className="me-2" />Reply to this review
                                                                                            </button>
                                                                                        </div>
                                                                                    </div>
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                    </li>
                                                                );
                                                            })}
                                                        </ul>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="row align-items-start g-4">
                                        <div className="col-xl-12 col-lg-12 col-md-12">
                                            © {new Date().getFullYear()} ListingHub. Develop with <FaHeart className="ms-1 text-danger"></FaHeart>  By <Link href="https://shreethemes.in/" target="_blank">Shreethemes</Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section >

            <div className="modal modal-lg fade" id="replyModal" tabIndex={-1} aria-labelledby="replyModalLabel" aria-hidden="true">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header bg-light border-0 px-md-5 d-flex justify-content-between">
                            <h4 className="modal-title fw-medium" id="replyModalLabel">Reply Message</h4>
                            <Link href="#" data-bs-dismiss="modal" aria-label="Close" className="square--40 circle bg-light-danger text-danger"><BsX className="" /></Link>
                        </div>
                        <div className="modal-body p-md-5">
                            <div className="messageForm">
                                <div className="form-group mb-3">
                                    <textarea
                                        className="form-control"
                                        placeholder="Type your Message"
                                        value={replyText}
                                        onChange={(e) => setReplyText(e.target.value)}
                                    ></textarea>
                                </div>
                                <button
                                    type="button"
                                    className="btn btn-primary fw-medium px-md-5"
                                    onClick={handleReplySubmit}
                                    disabled={submitting}
                                >
                                    {submitting ? "Sending..." : "Reply"}
                                    <BsArrowRight className="ms-2" />
                                </button>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            <BackToTop />
        </>
    )
}