'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

import AdminNavbar from '../components/navbar/admin-navbar';
import AdminSidebar from '../components/admin/admin-sidebar';
import BackToTop from '../components/back-to-top';

import { BsCheck2Circle, BsPatchPlus, BsStarFill, BsStarHalf, BsX } from 'react-icons/bs';
import { FaHeart } from 'react-icons/fa6';

import { getAllEventList } from '../services/admin-services';
const falbackImage = '/img/black-bacardi.jpeg'

interface Business {
    id: string;
    title: string;
    media: string;
    mediaType: string;
    location: string;
    category: string[];
}

export default function EventListings() {
    const [current, setCurrent] = useState('');
    const [eventsList, setEvents] = useState<Business[]>([]);

    useEffect(() => {
        const fetchEvents = async () => {
            try {
                const data = await getAllEventList();
                setEvents(data || []);
            } catch (error) {
                console.error('Failed to fetch eventsList:', error);
            }
        };

        fetchEvents();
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


                                <div className="dashHeader p-xl-5 p-4 pb-xl-0 pb-0 py-lg-0 py-5 d-flex justify-content-between align-items-center flex-wrap">
                                    <h2 className="fw-medium mb-0">Event List</h2>
                                    {/* Left Side - Button */}
                                    <div>
                                        <li className={`${current === '/add-events' ? 'active' : ''}`} style={{ listStyle: 'none' }}>
                                            <Link href="/add-events" className="d-flex align-items-center btn btn-primary">
                                                <BsPatchPlus className="me-2" /> Add Event
                                            </Link>
                                        </li>
                                    </div>
                                </div>

                                <div className="dashCaption p-xl-5 p-3 p-md-4">
                                    <div className="row align-items-start g-4 mb-lg-5 mb-4">
                                        <div className="col-xl-12 col-lg-12 col-md-12">
                                            <div className="card rounded-3 shadow-sm">
                                                <div className="card-header px-4 py-3">
                                                    <h4 className="m-0">Manage Event List</h4>
                                                </div>
                                                <div className="card-body p-0">
                                                    <ul className="dashboardListgroup">
                                                        {eventsList.map((item, index) => (
                                                            <li key={item.id}>
                                                                <div className="mngListings">
                                                                    <div className="d-flex align-items-center justify-content-start gap-3 flex-wrap">
                                                                        <div className="mngListinfirst">
                                                                            <div className="d-flex align-items-center justify-content-start gap-3 flex-wrap">
                                                                                <div className="mngListings-thumb">
                                                                                    <figure className="m-0">
                                                                                        {item.mediaType === 'video' ? (
                                                                                            <video
                                                                                                src={item.media || falbackImage}
                                                                                                className="w-100 h-100 rounded-top"
                                                                                                autoPlay
                                                                                                muted
                                                                                                loop
                                                                                                playsInline
                                                                                                disablePictureInPicture
                                                                                                controlsList="nodownload nofullscreen noremoteplayback"
                                                                                                style={{ objectFit: 'cover' }}
                                                                                            />
                                                                                        ) : (
                                                                                            <Image
                                                                                                src={item.media || falbackImage}
                                                                                                width={0}
                                                                                                height={0}
                                                                                                sizes="100vw"
                                                                                                style={{ width: '100%', height: 'auto' }}
                                                                                                className="img-fluid rounded"
                                                                                                alt={item.title}
                                                                                            />
                                                                                        )}
                                                                                    </figure>
                                                                                </div>

                                                                                <div className="mngListings-caps">
                                                                                    <h5 className="mnglstTitle">{item.title}</h5>
                                                                                    <span>{item.location}</span>
                                                                                    <div className="d-flex align-items-center justify-content-start gap-2 mt-3">
                                                                                        <div className="ratingView" data-rating="5.0">
                                                                                            <BsStarFill className="text-warning me-1" />
                                                                                            <BsStarFill className="text-warning me-1" />
                                                                                            <BsStarFill className="text-warning me-1" />
                                                                                            <BsStarFill className="text-warning me-1" />
                                                                                            <BsStarHalf className="text-warning me-1" />
                                                                                        </div>
                                                                                        <div className="text-md">5.0 Reviews</div>
                                                                                    </div>
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                        <div className="mngListinlast">
                                                                            <div className="d-flex align-items-center justify-content-start gap-3">
                                                                                <Link href={`/add-events?id=${item.id}`} className="btn btn-sm btn-light-success fw-medium rounded-pill">
                                                                                    <BsCheck2Circle className="me-1" />Edit
                                                                                </Link>
                                                                                {/* <Link href="#" className="btn btn-sm btn-light-danger fw-medium rounded-pill">
                                                                                    <BsX className="me-1" />Delete
                                                                                </Link> */}
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </li>
                                                        ))}
                                                    </ul>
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
    );
}
