'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

import AdminNavbar from '../components/navbar/admin-navbar';
import AdminSidebar from '../components/admin/admin-sidebar';
import BackToTop from '../components/back-to-top';

import { BsCheck2, BsCheck2Circle, BsFileText, BsGearFill, BsPatchCheck, BsPatchPlus, BsSearch, BsSend, BsStarFill, BsStarHalf, BsX } from 'react-icons/bs';
import { FaArrowLeft, FaArrowRight, FaHeart } from 'react-icons/fa6';

import { getAllEventList, GetEventStatusList, UpdateBusinessStatus, UpdateEventStatus } from '../services/admin-services';
import SweetAlertService from '../services/SweetAlertService';
import { AxiosError } from 'axios';
const falbackImage = '/img/black-bacardi.jpeg'

const getStatusIcon = (label: string) => {
    switch (label?.toLowerCase()) {
        case "live":
            return <BsPatchCheck className="me-1" />;
        case "draft":
            return <BsFileText className="me-1" />;
        case "rejected":
            return <BsX className="me-1" />;
        case "approved":
            return <BsCheck2 className="me-1" />;
        case "submit for approval":
            return <BsSend className="me-1" />;
        default:
            return null;
    }
};


interface Business {
    id: string;
    title: string;
    media: string;
    mediaType: string;
    location: string;
    category: string[];
    businessAddress: {
        city: string;
    };
    featuresId: string[];
    eventStatusName: string
}


export default function EventListings() {
    const [current, setCurrent] = useState('');
    const [eventsList, setEvents] = useState<Business[]>([]);
    const [statusList, setStatusList] = useState<any[]>([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 3; // Change as per your requirement
    const [searchQuery, setSearchQuery] = useState("");
    const [locationQuery, setLocationQuery] = useState("");
    const [loading, setLoading] = useState(false);

    const [userDetails, setUserDetails] = useState<any>(null);
    useEffect(() => {
        const storedDetails = localStorage.getItem('UserDetails');
        if (storedDetails) {
            setUserDetails(JSON.parse(storedDetails));
        }
    }, []);
    // Fetch status list
    useEffect(() => {
        const fetchStatusList = async () => {
            try {
                const res = await GetEventStatusList();
                setStatusList(res || []);
            } catch (error) {
                console.error("Failed to fetch status list:", error);
            }
        };
        fetchStatusList();
    }, []);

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




    const handleStatusChange = async (businessId: string, statusValue: string) => {
        try {
            const response = await UpdateEventStatus(statusValue, businessId);

            if (response?.isSuccessful) {
                SweetAlertService.success({
                    message: response?.messageDetail?.message || "Status updated successfully",
                });
            } else {
                SweetAlertService.failed({
                    data: { message: response?.messageDetail?.message || "" },
                    message: response?.messageDetail?.message || "Failed to update business status",
                });
            }

            // Refresh list
            const data = await getAllEventList();
            setEvents(data || []);

        } catch (err) {
            const error = err as AxiosError<any>;
            SweetAlertService.failed({
                data: { message: error?.response?.data?.messageDetail?.message || "" },
                message: "Error occurred while updating status",
            });
        }
    };



    // Filter statuses based on role
    const filteredStatusList = React.useMemo(() => {
        if (!userDetails || !statusList.length) return [];

        const normalizedRole = userDetails?.roleId;
        return statusList.filter((status: any) => {
            const label = (status?.label || status?.name || "").trim().toLowerCase();

            if (normalizedRole === "6890735b300a1e50ba68cb5b") {
                // Business Owner → only allow submit for approval
                return label.includes("submit for approval");
            }

            if (normalizedRole === "68907343300a1e50ba68cb59") {
                // Admin → allow multiple
                return (
                    label.includes("submit for approval") ||
                    label.includes("approved") ||
                    label.includes("rejected")
                );
            }

            return false;
        });
    }, [userDetails, statusList]);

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

                                                                                        {/* Status Badge */}
                                                                                        <div className="d-flex align-items-center justify-content-start gap-2 mt-3">
                                                                                            {item?.eventStatusName && (
                                                                                                <span
                                                                                                    style={{
                                                                                                        display: 'inline-block',
                                                                                                        padding: '0.2rem 0.6rem',
                                                                                                        borderRadius: '20px',
                                                                                                        fontSize: '0.8rem',
                                                                                                        fontWeight: 600,
                                                                                                        marginTop: '0.25rem',
                                                                                                        backgroundColor:
                                                                                                            item.eventStatusName === 'Live'
                                                                                                                ? '#d4edda'
                                                                                                                : item.eventStatusName === 'Draft'
                                                                                                                    ? '#e2e3e5'
                                                                                                                    : item.eventStatusName === 'Rejected'
                                                                                                                        ? '#f8d7da'
                                                                                                                        : item.eventStatusName === 'Approved'
                                                                                                                            ? '#d1ecf1'
                                                                                                                            : item.eventStatusName === 'Submit For Approval'
                                                                                                                                ? '#fff3cd'
                                                                                                                                : item.eventStatusName === 'Publish'
                                                                                                                                    ? '#c1dbffff'
                                                                                                                                    : item.eventStatusName === 'Deactivate'
                                                                                                                                        ? '#ffc2c2ff'
                                                                                                                                        : '#f0f0f0',
                                                                                                        color:
                                                                                                            item.eventStatusName === 'Live'
                                                                                                                ? '#155724'
                                                                                                                : item.eventStatusName === 'Draft'
                                                                                                                    ? '#383d41'
                                                                                                                    : item.eventStatusName === 'Rejected'
                                                                                                                        ? '#721c24'
                                                                                                                        : item.eventStatusName === 'Approved'
                                                                                                                            ? '#0c5460'
                                                                                                                            : item.eventStatusName === 'Submit For Approval'
                                                                                                                                ? '#856404'
                                                                                                                                : item.eventStatusName === 'Publish'
                                                                                                                                    ? '#0057b4ff'
                                                                                                                                    : item.eventStatusName === 'Deactivate'
                                                                                                                                        ? '#be0000ff'
                                                                                                                                        : '#333',
                                                                                                    }}
                                                                                                >
                                                                                                    {item.eventStatusName}
                                                                                                </span>
                                                                                            )}
                                                                                        </div>

                                                                                        {/* <div className="d-flex align-items-center justify-content-start gap-2 mt-3">
                                                                                            <div className="ratingView" data-rating="5.0">
                                                                                                <BsStarFill className="text-warning me-1" />
                                                                                                <BsStarFill className="text-warning me-1" />
                                                                                                <BsStarFill className="text-warning me-1" />
                                                                                                <BsStarFill className="text-warning me-1" />
                                                                                                <BsStarHalf className="text-warning me-1" />
                                                                                            </div>
                                                                                            <div className="text-md">5.0 Reviews</div>
                                                                                        </div> */}
                                                                                    </div>
                                                                                </div>
                                                                            </div>
                                                                            <div className="mngListinlast">
                                                                                <div className="d-flex align-items-center justify-content-start gap-3">

                                                                                    <div className="d-flex align-items-center justify-content-start gap-3">
                                                                                        {/* Action Dropdown */}
                                                                                        <div className="dropdown">
                                                                                            <button
                                                                                                className="btn btn-sm btn-primary fw-medium rounded-pill dropdown-toggle"
                                                                                                type="button"
                                                                                                id={`actionDropdown-${item.id}`}
                                                                                                data-bs-toggle="dropdown"
                                                                                                aria-expanded="false"
                                                                                            >
                                                                                                <BsGearFill className="me-1" /> Action
                                                                                            </button>

                                                                                            <ul className="dropdown-menu" aria-labelledby={`actionDropdown-${item.id}`}>
                                                                                                {/* Edit option */}

                                                                                                {!(["approved", "publish"].includes((item.eventStatusName || "").trim().toLowerCase())) && (
                                                                                                    <li>
                                                                                                        <Link
                                                                                                            className="dropdown-item"
                                                                                                            href={`/add-events?id=${item.id}`}
                                                                                                        >
                                                                                                            <BsCheck2Circle className="me-1" /> Edit
                                                                                                        </Link>
                                                                                                    </li>
                                                                                                )}

                                                                                                <li>
                                                                                                    <Link
                                                                                                        className="dropdown-item"
                                                                                                        href={`/review?id=${item.id}`}
                                                                                                    >
                                                                                                        <BsCheck2Circle className="me-1" /> View Reviews
                                                                                                    </Link>
                                                                                                </li>

                                                                                                {/* Dynamic status list based on role + current business status */}
                                                                                                {statusList.filter((status: any) => {
                                                                                                    const label = (status?.label || status?.name || "").trim().toLowerCase();
                                                                                                    const role = userDetails?.roleId;
                                                                                                    const currentStatus = (item.eventStatusName || "").trim().toLowerCase();

                                                                                                    if (role === "6890735b300a1e50ba68cb5b") {
                                                                                                        // Business Owner
                                                                                                        if (currentStatus === "draft") {
                                                                                                            return label.includes("submit for approval");
                                                                                                        }
                                                                                                        if (currentStatus === "approved") {
                                                                                                            return label.includes("publish") || label.includes("deactivate");
                                                                                                        }
                                                                                                    }

                                                                                                    if (role === "68907343300a1e50ba68cb59") {
                                                                                                        // Admin
                                                                                                        if (currentStatus === "submit for approval") {
                                                                                                            return label.includes("approved") || label.includes("rejected");
                                                                                                        }
                                                                                                        if (currentStatus === "draft") {
                                                                                                            return label.includes("submit for approval");
                                                                                                        }
                                                                                                        if (currentStatus === "approved") {
                                                                                                            return label.includes("publish") || label.includes("deactivate");
                                                                                                        }
                                                                                                    }

                                                                                                    return false;
                                                                                                })
                                                                                                    .map((status: any) => (
                                                                                                        <li key={status.id}>
                                                                                                            <button
                                                                                                                className={`dropdown-item ${status?.label?.toLowerCase() === "rejected" ? "text-danger" : ""
                                                                                                                    }`}
                                                                                                                onClick={() => handleStatusChange(item.id, status.id)}
                                                                                                            >
                                                                                                                {getStatusIcon(status.name)}
                                                                                                                {status.name}
                                                                                                            </button>
                                                                                                        </li>
                                                                                                    ))}
                                                                                            </ul>



                                                                                        </div>
                                                                                    </div>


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
