'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

import AdminNavbar from '../components/navbar/admin-navbar';
import AdminSidebar from '../components/admin/admin-sidebar';
import BackToTop from '../components/back-to-top';

import { BsCheck2Circle, BsPatchPlus, BsSearch, BsStarFill, BsStarHalf, BsX } from 'react-icons/bs';
import { FaArrowLeft, FaArrowRight, FaHeart } from 'react-icons/fa6';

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
    const [searchTerm, setSearchTerm] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 3; // Change as per your requirement
    const [searchQuery, setSearchQuery] = useState("");
    const [locationQuery, setLocationQuery] = useState("");
    const [loading, setLoading] = useState(false);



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


    const filteredEvents = eventsList.filter((item) => {
        const queryMatch =
            searchQuery.trim() === "" ||
            item.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            String(item.category).toLowerCase().includes(searchQuery.toLowerCase());

        const locationMatch =
            locationQuery.trim() === "" ||
            item.location?.toLowerCase().includes(locationQuery.toLowerCase());

        return queryMatch && locationMatch;
    });

    const totalPages = Math.ceil(filteredEvents.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currentEvents = filteredEvents.slice(startIndex, endIndex);

    const handlePageChange = (page: number) => {
        if (page >= 1 && page <= totalPages) {
            setCurrentPage(page);
        }
    };
    const handleSearch = () => {
        setLoading(true);
        setTimeout(() => setLoading(false), 300); // simulate short delay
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


                                <div className="dashHeader p-xl-5 p-4 pb-xl-0 pb-0 py-lg-0 py-5 d-flex justify-content-between align-items-center flex-wrap gap-3">
                                    {/* Left Side - Title */}
                                    <h3 className="fw-medium mb-0">Event List</h3>

                                    {/* Right Side - Search + Button */}
                                    <div className="d-flex align-items-center gap-2 flex-wrap">
                                        {/* Search Input */}
                                        <input
                                            type="text"
                                            style={{
                                                border: 'none',
                                                boxShadow: '0 2px 6px rgba(0,0,0,0.05)',
                                                borderRadius: '50px',
                                                padding: '0.5rem 1.2rem',
                                                fontSize: '0.95rem',
                                                minWidth: '220px',
                                            }}
                                            placeholder="Search Event's..."
                                            value={searchQuery}
                                            onChange={(e) => setSearchQuery(e.target.value)}
                                            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                                        />

                                        {/* Add Event Button */}
                                        <Link
                                            href="/add-events"
                                            className="d-flex align-items-center  btn-primary"
                                            style={{
                                                borderRadius: '50px',
                                                padding: '0.5rem 1.2rem',
                                                fontSize: '0.95rem',
                                                lineHeight: '1.5',
                                            }}
                                        >
                                            <BsPatchPlus className="me-2" /> Add Event
                                        </Link>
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
                                                        {currentEvents.length > 0 ? (
                                                            currentEvents.map((item) => (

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
                                                            ))
                                                        ) : (
                                                            <li className="p-3 text-muted">No events found</li>
                                                        )}
                                                    </ul>

                                                    <div className="row align-items-center justify-content-center mt-5 mb-3">
                                                        <div className="col-xl-12 col-lg-12 col-md-12">
                                                            <nav aria-label="Page navigation">
                                                                <ul className="pagination justify-content-center">
                                                                    <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                                                                        <button className="page-link" onClick={() => handlePageChange(currentPage - 1)}>
                                                                            <FaArrowLeft />
                                                                        </button>
                                                                    </li>

                                                                    {Array.from({ length: totalPages }, (_, index) => (
                                                                        <li
                                                                            key={index}
                                                                            className={`page-item ${currentPage === index + 1 ? 'active' : ''}`}
                                                                        >
                                                                            <button className="page-link" onClick={() => handlePageChange(index + 1)}>
                                                                                {index + 1}
                                                                            </button>
                                                                        </li>
                                                                    ))}

                                                                    <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                                                                        <button className="page-link" onClick={() => handlePageChange(currentPage + 1)}>
                                                                            <FaArrowRight />
                                                                        </button>
                                                                    </li>
                                                                </ul>
                                                            </nav>
                                                        </div>
                                                    </div>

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
