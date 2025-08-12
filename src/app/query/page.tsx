'use client';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';

import AdminNavbar from '../components/navbar/admin-navbar';
import AdminSidebar from '../components/admin/admin-sidebar';
import BackToTop from '../components/back-to-top';

import { BsArrowRight, BsReply, BsStarFill, BsStarHalf, BsX } from 'react-icons/bs';
import { FaHeart } from 'react-icons/fa6';
import { getAllQueryList } from '../services/admin-services';

interface Query {
    enquiryId: string;
    name: string;
    email: string;
    phoneNumber: string;
    subject: string;
    query: string;
}

export default function DashboardReview() {
    const [queryList, setQuery] = useState<Query[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchQuery = async () => {
            try {
                const data = await getAllQueryList();
                setQuery(data || []);
            } catch (error) {
                console.error('Failed to fetch query list:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchQuery();
    }, []);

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
                                    <h2 className="fw-medium mb-0">All Queries</h2>
                                </div>

                                <div className="dashCaption p-xl-5 p-3 p-md-4">
                                    <div className="row align-items-start g-4 mb-lg-5 mb-4">
                                        <div className="col-xl-12 col-lg-12 col-md-12">
                                            <div className="card rounded-3 shadow-sm">
                                                <div className="card-header px-4 py-3">
                                                    <h4 className="m-0">Queries</h4>
                                                </div>
                                                <div className="card-body p-0">
                                                    {loading ? (
                                                        <div className="p-4 text-center">Loading queries...</div>
                                                    ) : queryList.length === 0 ? (
                                                        <div className="p-4 text-center">No queries found.</div>
                                                    ) : (
                                                        <ul className="dashboardListgroup hovereffect">
                                                            {queryList.map((item, index) => (
                                                                <li key={index}>
                                                                    <div className="singleReviewswrap">
                                                                        <div className="singlereviews">
                                                                            <div className="reviewsInfo border rounded p-3 bg-light">
                                                                                <div className="reviewssupper d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3">
                                                                                    <div className="reviewsExtopper">
                                                                                        <div className="reviewrHeadline d-flex flex-column align-items-start">
                                                                                            <span className="fw-semibold">
                                                                                                Submitted by <span className="text-danger">{item.name}</span>
                                                                                            </span>
                                                                                            <small className="text-muted">
                                                                                                Email: <span className="fw-medium">{item.email}</span>
                                                                                            </small>
                                                                                            <small className="text-muted">
                                                                                                Phone: <span className="fw-medium">{item.phoneNumber || "N/A"}</span>
                                                                                            </small>
                                                                                        </div>
                                                                                        <div className="postedDate mt-2">
                                                                                            <strong>Subject:</strong> <span className="text-md">{item.subject}</span>
                                                                                        </div>
                                                                                    </div>
                                                                                </div>

                                                                                <div className="reviewsBody">
                                                                                    <div className="reviewDescription mb-3">
                                                                                        <p className="m-0">
                                                                                            <strong>Query:</strong> {item.query}
                                                                                        </p>
                                                                                    </div>
                                                                                    <div className="reviewreply text-end">
                                                                                        <button
                                                                                            type="button"
                                                                                            className="btn btn-sm fw-medium btn-primary rounded-pill"
                                                                                            data-bs-toggle="modal"
                                                                                            data-bs-target="#replyModal"
                                                                                        >
                                                                                            <BsReply className="me-2" />
                                                                                            Reply to Query
                                                                                        </button>
                                                                                    </div>
                                                                                </div>
                                                                            </div>

                                                                        </div>
                                                                    </div>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="row align-items-start g-4">
                                        <div className="col-xl-12 col-lg-12 col-md-12">
                                            <p className="text-muted m-0">
                                                © {new Date().getFullYear()} ChugCart. Develop with{' '}
                                                <FaHeart className="ms-1 text-danger" /> By{' '}
                                                <Link href="https://www.solzit.com/" target="_blank">Soluzione Services</Link>
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Reply Modal */}
            <div
                className="modal modal-lg fade"
                id="replyModal"
                tabIndex={-1}
                aria-labelledby="replyModalLabel"
                aria-hidden="true"
            >
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header bg-light border-0 px-md-5 d-flex justify-content-between">
                            <h4 className="modal-title fw-medium" id="replyModalLabel">
                                Reply Message
                            </h4>
                            <Link
                                href="#"
                                data-bs-dismiss="modal"
                                aria-label="Close"
                                className="square--40 circle bg-light-danger text-danger"
                            >
                                <BsX />
                            </Link>
                        </div>
                        <div className="modal-body p-md-5">
                            <div className="messageForm">
                                <div className="form-group">
                                    <textarea className="form-control" placeholder="Type your message here"></textarea>
                                </div>
                                <button type="button" className="btn btn-primary fw-medium px-md-5">
                                    Reply
                                    <BsArrowRight className="ms-2" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <BackToTop />
        </>
    );
}
