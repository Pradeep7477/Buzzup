'use client';

import React, { useEffect, useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';

import AdminNavbar from '../components/navbar/admin-navbar';
import AdminSidebar from '../components/admin/admin-sidebar';
import BackToTop from '../components/back-to-top';

import { BsCheck2, BsGearFill, BsPatchPlus, BsSearch, BsX } from 'react-icons/bs';
import { FaArrowLeft, FaArrowRight, FaHeart } from 'react-icons/fa6';

import { allCouponList, updateCouponStatus } from '../services/admin-services';
import SweetAlertService from '../services/SweetAlertService';
import { AxiosError } from 'axios';

const fallbackImage = '/img/black-bacardi.jpeg';

interface Coupon {
    id: string;
    businessId: string;
    businessName: string;
    code: string;
    discountType: string;
    discountValue: number;
    couponImage: string;
    maxDiscountAmount: number;
    minOrderAmount: number;
    validFrom: string;
    validUntil: string;
    applicableCategories: string[];
    applicableItems: string[];
    status?: string;
}

export default function CouponListings() {
    const [couponsList, setCouponsList] = useState<Coupon[]>([]);
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;
    const [searchQuery, setSearchQuery] = useState("");
    const [businessQuery, setBusinessQuery] = useState("");
    const [loading, setLoading] = useState(false);

    const [userDetails, setUserDetails] = useState<any>(null);

    useEffect(() => {
        const storedDetails = localStorage.getItem('UserDetails');
        if (storedDetails) {
            setUserDetails(JSON.parse(storedDetails));
        }
    }, []);

    // Fetch all coupons without pagination parameters
    useEffect(() => {
        debugger
        const fetchCoupons = async () => {
            debugger
            try {
                setLoading(true);
                const response = await allCouponList();
                setCouponsList(response?.data || []);
            } catch (error) {
                console.error('Failed to fetch coupons:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchCoupons();
    }, []);

    // Filter coupons based on search queries
    const filteredCoupons = useMemo(() => {
        return couponsList.filter((item) => {
            const queryMatch =
                searchQuery.trim() === "" ||
                item.code?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                String(item.code).toLowerCase().includes(searchQuery.toLowerCase());

            const businessMatch =
                businessQuery.trim() === "" ||
                item.businessName?.toLowerCase().includes(businessQuery.toLowerCase());

            return queryMatch && businessMatch;
        });
    }, [couponsList, searchQuery, businessQuery]);

    // Calculate pagination data
    const totalPages = Math.ceil(filteredCoupons.length / itemsPerPage);
    const currentCoupons = useMemo(() => {
        const startIndex = (currentPage - 1) * itemsPerPage;
        return filteredCoupons.slice(startIndex, startIndex + itemsPerPage);
    }, [filteredCoupons, currentPage, itemsPerPage]);

    const handleSearch = () => {
        setLoading(true);
        setTimeout(() => setLoading(false), 300);
        setCurrentPage(1); // Reset to first page when searching
    };

    const handleStatusChange = async (couponId: string, currentStatus: string) => {
        try {
            const newStatus = currentStatus === 'active' ? 'inactive' : 'active';
            // Create status update object
            const statusData = {
                couponId: couponId,
                status: newStatus
            };

            const response = await updateCouponStatus(statusData);

            if (response?.isSuccessful) {
                SweetAlertService.success({
                    message: response?.messageDetail?.message || "Status updated successfully",
                });

                // Update the local state to reflect the change
                setCouponsList(prev => prev.map(coupon =>
                    coupon.id === couponId ? { ...coupon, status: newStatus } : coupon
                ));
            } else {
                SweetAlertService.failed({
                    data: { message: response?.messageDetail?.message || "" },
                    message: response?.messageDetail?.message || "Failed to update coupon status",
                });
            }
        } catch (err) {
            const error = err as AxiosError<any>;
            SweetAlertService.failed({
                data: { message: error?.response?.data?.messageDetail?.message || "" },
                message: "Error occurred while updating status",
            });
        }
    };

    const formatDiscount = (coupon: Coupon) => {
        if (coupon.discountType === 'percentage') {
            return `${coupon.discountValue}% off (up to ₹${coupon.maxDiscountAmount})`;
        } else {
            return `₹${coupon.discountValue} off`;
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

                                <div className="dashHeader p-xl-5 p-4 pb-xl-0 pb-0 py-lg-0 py-5 d-flex justify-content-between align-items-center flex-wrap gap-3">
                                    <h3 className="fw-medium mb-0">Coupon List</h3>

                                    <div className="d-flex align-items-center gap-2 flex-wrap">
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
                                            placeholder="Search Coupon Code..."
                                            value={searchQuery}
                                            onChange={(e) => setSearchQuery(e.target.value)}
                                            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                                        />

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
                                            placeholder="Search Business..."
                                            value={businessQuery}
                                            onChange={(e) => setBusinessQuery(e.target.value)}
                                            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                                        />
                                    </div>
                                </div>

                                <div className="dashCaption p-xl-5 p-3 p-md-4">
                                    <div className="row align-items-start g-4 mb-lg-5 mb-4">
                                        <div className="col-xl-12 col-lg-12 col-md-12">
                                            <div className="card rounded-3 shadow-sm">
                                                <div className="card-header px-4 py-3 d-flex justify-content-between align-items-center">
                                                    <h4 className="m-0">Manage Coupon List</h4>
                                                    <span className="text-muted">
                                                        Showing {currentCoupons.length} of {filteredCoupons.length} coupons
                                                    </span>
                                                </div>

                                                <div className="card-body p-0">
                                                    <ul className="dashboardListgroup">
                                                        {currentCoupons.length > 0 ? (
                                                            currentCoupons.map((item) => (
                                                                <li key={item.id}>
                                                                    <div className="mngListings">
                                                                        <div className="d-flex align-items-center justify-content-start gap-3 flex-wrap">
                                                                            <div className="mngListinfirst">
                                                                                <div className="d-flex align-items-center justify-content-start gap-3 flex-wrap">
                                                                                    <div className="mngListings-thumb">
                                                                                        <figure className="m-0">
                                                                                            <Image
                                                                                                src={item.couponImage || fallbackImage}
                                                                                                width={0}
                                                                                                height={0}
                                                                                                sizes="100vw"
                                                                                                style={{ width: '100%', height: 'auto' }}
                                                                                                className="img-fluid rounded"
                                                                                                alt={item.code}
                                                                                            />
                                                                                        </figure>
                                                                                    </div>

                                                                                    <div className="mngListings-caps">
                                                                                        <h5 className="mnglstTitle">{item.code}</h5>
                                                                                        <span className="d-block">{item.businessName}</span>
                                                                                        <span className="d-block text-primary fw-medium">{formatDiscount(item)}</span>

                                                                                        {/* Status Badge */}
                                                                                        <div className="d-flex align-items-center justify-content-start gap-2 mt-2">
                                                                                            <span
                                                                                                style={{
                                                                                                    display: 'inline-block',
                                                                                                    padding: '0.2rem 0.6rem',
                                                                                                    borderRadius: '20px',
                                                                                                    fontSize: '0.8rem',
                                                                                                    fontWeight: 600,
                                                                                                    backgroundColor: item.status === 'active' ? '#d4edda' : '#f8d7da',
                                                                                                    color: item.status === 'active' ? '#155724' : '#721c24',
                                                                                                }}
                                                                                            >
                                                                                                {item.status === 'active' ? 'Active' : 'Inactive'}
                                                                                            </span>
                                                                                        </div>
                                                                                    </div>
                                                                                </div>
                                                                            </div>
                                                                            <div className="mngListinlast">
                                                                                <div className="d-flex align-items-center justify-content-start gap-3">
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
                                                                                            <li>
                                                                                                <button
                                                                                                    className="dropdown-item"
                                                                                                    onClick={() => handleStatusChange(item.id, item.status || 'inactive')}
                                                                                                >
                                                                                                    {item.status === 'active' ? (
                                                                                                        <>
                                                                                                            <BsX className="me-1" /> Deactivate
                                                                                                        </>
                                                                                                    ) : (
                                                                                                        <>
                                                                                                            <BsCheck2 className="me-1" /> Activate
                                                                                                        </>
                                                                                                    )}
                                                                                                </button>
                                                                                            </li>
                                                                                        </ul>
                                                                                    </div>
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                </li>
                                                            ))
                                                        ) : (
                                                            <li className="p-3 text-muted">No coupons found</li>
                                                        )}
                                                    </ul>

                                                    {totalPages > 1 && (
                                                        <div className="row align-items-center justify-content-center mt-5 mb-3">
                                                            <div className="col-xl-12 col-lg-12 col-md-12">
                                                                <nav aria-label="Page navigation">
                                                                    <ul className="pagination justify-content-center">
                                                                        <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                                                                            <button className="page-link" onClick={() => setCurrentPage(currentPage - 1)}>
                                                                                <FaArrowLeft />
                                                                            </button>
                                                                        </li>

                                                                        {Array.from({ length: totalPages }, (_, index) => (
                                                                            <li
                                                                                key={index}
                                                                                className={`page-item ${currentPage === index + 1 ? "active" : ""}`}
                                                                            >
                                                                                <button className="page-link" onClick={() => setCurrentPage(index + 1)}>
                                                                                    {index + 1}
                                                                                </button>
                                                                            </li>
                                                                        ))}

                                                                        <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
                                                                            <button className="page-link" onClick={() => setCurrentPage(currentPage + 1)}>
                                                                                <FaArrowRight />
                                                                            </button>
                                                                        </li>
                                                                    </ul>
                                                                </nav>
                                                            </div>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="row align-items-start g-4">
                                        <div className="col-xl-12 col-lg-12 col-md-12">
                                            <p className="text-muted m-0">
                                                © {new Date().getFullYear()} BuzzUpp. Develop with{' '}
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