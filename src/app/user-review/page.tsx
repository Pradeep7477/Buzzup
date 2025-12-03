"use client";

import React, { useEffect, useState } from "react";
import { GetReviewListByUser } from "../services/business-services";
import BackToTop from "../components/back-to-top";
import { FaHeart } from "react-icons/fa6";
import AdminSidebar from "../components/admin/admin-sidebar";
import AdminNavbar from "../components/navbar/admin-navbar";
import Link from 'next/link'
import Image from 'next/image'

interface Review {
    id: string;
    userName: string;
    businessName: string;
    rating: number;
    description: string;
    createdDate: string;
    mediaFilesBase64?: string[];
    getReviewReplyDto?: {
        replyText: string;
    };
}

const UserReview: React.FC = () => {
    const [userDetails, setUserDetails] = useState<any>(null);
    const [userReviewList, setUserReviewList] = useState<Review[]>([]);
    const [loading, setLoading] = useState<boolean>(true);

    // Load user details
    useEffect(() => {
        const storedDetails = localStorage.getItem("UserDetails");
        if (storedDetails) {
            const parsedDetails = JSON.parse(storedDetails);
            setUserDetails(parsedDetails);
        }
    }, []);

    // Load reviews only if user role is correct
    useEffect(() => {
        debugger
        if (!userDetails) return;
        if (userDetails.roleId !== "6890734c300a1e50ba68cb5a") return;

        loadUserReviews();
    }, [userDetails]);

    // Fetch data
    const loadUserReviews = async () => {
        try {
            setLoading(true);
            const response = await GetReviewListByUser();

            if (response?.isSuccessful && response.data) {
                setUserReviewList(response.data);
            }
        } catch (error) {
            console.error("Failed to fetch user reviews:", error);
        } finally {
            setLoading(false);
        }
    };

    // Render rating stars
    const renderStars = (rating: number) => {
        return Array.from({ length: 5 }, (_, i) => (
            <i
                key={i}
                className={`fa fa-star ${i < rating ? "text-warning" : "text-secondary"}`}
            ></i>
        ));
    };

    return (
        <>
            <AdminNavbar />

            <section className="p-0">
                <div className="container-fluid p-0">
                    <div className="row user-dashboard g-0">
                        <AdminSidebar />
                        <div className="col-xl-10 col-lg-9 col-md-12 pt-lg-0 ">
                            <div className="user-dashboard-box bg-light">

                                {/* <div className="dashHeader p-xl-5 p-4 pb-xl-0 pb-0 py-lg-0 py-5">
                                    <h2 className="fw-medium mb-0">All Reviews</h2>
                                </div> */}

                                <div className="dashCaption p-xl-5 p-3 p-md-4">

                                    <div className="row align-items-start g-4 mb-lg-5 mb-4 ">
                                        <div className="col-xl-12 col-lg-12 col-md-12">
                                            <div className="card rounded-3 shadow-sm">
                                                <div className="card-header px-4 py-3 d-flex justify-content-between align-items-center">
                                                    <h4 className="m-0">My Reviews</h4>
                                                </div>

                                                <div className="card-body p-0">
                                                    {loading ? (
                                                        <div className="text-center p-4">Loading your reviews...</div>
                                                    ) : userReviewList.length === 0 ? (
                                                        <div className="text-center p-4">You have not posted any reviews yet.</div>
                                                    ) : (
                                                        <ul className="dashboardListgroup hovereffect">
                                                            {userReviewList.map((item) => {
                                                                const initials = item.userName.charAt(0).toUpperCase();
                                                                const avatarColor = `hsl(${Math.floor(Math.random() * 360)}, 70%, 50%)`;

                                                                return (
                                                                    <li key={item.id}>
                                                                        <div className="singleReviewswrap">
                                                                            <div className="singlereviews">
                                                                                {/* Avatar */}
                                                                                <div className="reviewerAvatar">
                                                                                    <figure className="m-0">
                                                                                        <div
                                                                                            className="img-fluid circle avatar-xl d-flex align-items-center justify-content-center"
                                                                                            style={{
                                                                                                backgroundColor: avatarColor,
                                                                                                color: "white",
                                                                                                width: "80px",
                                                                                                height: "80px",
                                                                                                fontSize: "24px",
                                                                                                fontWeight: "bold",
                                                                                            }}
                                                                                        >
                                                                                            {initials}
                                                                                        </div>
                                                                                    </figure>
                                                                                </div>

                                                                                {/* Review Content */}
                                                                                <div className="reviewsInfo">
                                                                                    <div className="reviewssupper d-flex align-items-center justify-content-between flex-wrap gap-2 mb-2">
                                                                                        <div className="reviewsExtopper">
                                                                                            <div className="d-flex align-items-center gap-2">
                                                                                                <h6 className="messageuserTitle">{item.userName}</h6>
                                                                                                <span>reviewed</span>
                                                                                                <span className="fw-medium text-primary">{item.businessName}</span>
                                                                                            </div>
                                                                                            <div className="postedDate">
                                                                                                <span className="text-md">
                                                                                                    {new Date(item.createdDate).toLocaleDateString()}
                                                                                                </span>
                                                                                            </div>
                                                                                        </div>

                                                                                        <div className="flxLast">
                                                                                            <div className="reviewsStar">{renderStars(item.rating)}</div>
                                                                                        </div>
                                                                                    </div>

                                                                                    {/* Review body */}
                                                                                    <div className="reviewsBody">
                                                                                        <p className="m-0 mb-2">{item.description}</p>

                                                                                        {item.getReviewReplyDto ? (
                                                                                            <div className="mt-2 p-3 rounded bg-light border">
                                                                                                <strong>Admin Reply:</strong>
                                                                                                <p className="m-0">{item.getReviewReplyDto.replyText}</p>
                                                                                            </div>
                                                                                        ) : (
                                                                                            <div className="mt-2 text-muted fst-italic">
                                                                                                No reply from admin yet.
                                                                                            </div>
                                                                                        )}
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



            <BackToTop />
        </>
    );
};

export default UserReview;
