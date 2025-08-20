'use client'
import React, { Suspense, useEffect, useState } from 'react'
import Link from 'next/link'

import AdminNavbar from '../components/navbar/admin-navbar'
import AdminSidebar from '../components/admin/admin-sidebar'
import BackToTop from '../components/back-to-top'
import adminServices from '../services/admin-services'

import { FaHeart } from 'react-icons/fa6'

interface Subscriber {
    id: string;
    email: string;
}

export default function SubscribersPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <EmailSubscribers />
        </Suspense>
    );
}

function EmailSubscribers() {
    const [subscriberList, setSubscriberList] = useState<Subscriber[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchSubscribers = async () => {
            try {
                setLoading(true);
                const response = await adminServices.SubscriberList();
                if (response?.isSuccessful && response.data) {
                    setSubscriberList(response.data);
                }
            } catch (error) {
                console.error('Error fetching subscribers:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchSubscribers();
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
                                    <h2 className="fw-medium mb-0">Email Subscribers</h2>
                                </div>

                                <div className="dashCaption p-xl-5 p-3 p-md-4">
                                    <div className="row align-items-start g-4 mb-lg-5 mb-4">
                                        <div className="col-xl-12 col-lg-12 col-md-12">
                                            <div className="card rounded-3 shadow-sm">
                                                <div className="card-header px-4 py-3">
                                                    <h4 className="m-0">All Subscribed Emails</h4>
                                                </div>
                                                <div className="card-body p-0">
                                                    {loading ? (
                                                        <div className="text-center p-4">Loading subscribers...</div>
                                                    ) : subscriberList.length === 0 ? (
                                                        <div className="text-center p-4">No subscribers found</div>
                                                    ) : (
                                                        <ul className="dashboardListgroup hovereffect">
                                                            {subscriberList.map((item: Subscriber, index: number) => {
                                                                // Create avatar initials (first letter of email)
                                                                const initials = item.email.charAt(0).toUpperCase();
                                                                const avatarColor = `hsl(${Math.floor(Math.random() * 360)}, 70%, 50%)`;

                                                                return (
                                                                    <li key={item.id}>
                                                                        <div className="singleReviewswrap">
                                                                            <div className="singlereviews d-flex align-items-center gap-3">
                                                                                <div className="reviewerAvatar">
                                                                                    <figure className="m-0">
                                                                                        <div
                                                                                            className="img-fluid circle avatar-xl d-flex align-items-center justify-content-center"
                                                                                            style={{
                                                                                                backgroundColor: avatarColor,
                                                                                                color: 'white',
                                                                                                width: '60px',
                                                                                                height: '60px',
                                                                                                fontSize: '20px',
                                                                                                fontWeight: 'bold'
                                                                                            }}
                                                                                        >
                                                                                            {initials}
                                                                                        </div>
                                                                                    </figure>
                                                                                </div>

                                                                                <div className="reviewsInfo">
                                                                                    <div className="reviewssupper d-flex align-items-center justify-content-between flex-wrap gap-2">
                                                                                        <h6 className="messageuserTitle mb-0">{item.email}</h6>
                                                                                        <span className="text-muted small">Subscriber #{index + 1}</span>
                                                                                    </div>
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                    </li>
                                                                )
                                                            })}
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

            <BackToTop />
        </>
    )
}
