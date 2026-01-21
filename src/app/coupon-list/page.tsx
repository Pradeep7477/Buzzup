'use client';

import React, { useEffect, useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';

import AdminNavbar from '../components/navbar/admin-navbar';
import AdminSidebar from '../components/admin/admin-sidebar';
import BackToTop from '../components/back-to-top';

import { BsCheck2, BsGearFill, BsX, BsSearch, BsChevronDown } from 'react-icons/bs';
import { FaArrowLeft, FaArrowRight, FaHeart } from 'react-icons/fa6';

import { allCouponList, updateCouponStatus, getAllActiveUser, } from '../services/admin-services';
import { AssignPrivateCoupon } from '../services/admin-services'
import SweetAlertService from '../services/SweetAlertService';
import { AxiosError } from 'axios';
import { useRouter } from 'next/navigation';

const fallbackImage = '/img/coupon_image_fixed.png';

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
    statusName?: string;
    statusId?: string;
    isPrivate: boolean;
    userId?: string[];
    title?: string;
    maxRedemptionCount?: number;
    currentRedemptionCount?: number;
}

interface UserType {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
}

export default function CouponListings() {
    const router = useRouter();
    const [couponsList, setCouponsList] = useState<Coupon[]>([]);
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;
    const [searchQuery, setSearchQuery] = useState("");
    const [businessQuery, setBusinessQuery] = useState("");
    const [loading, setLoading] = useState(false);

    // Modal state
    const [showModal, setShowModal] = useState(false);
    const [selectedCoupon, setSelectedCoupon] = useState<Coupon | null>(null);
    const [users, setUsers] = useState<UserType[]>([]);
    const [selectedUserIds, setSelectedUserIds] = useState<string[]>([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [assigning, setAssigning] = useState(false);
    const [loadingUsers, setLoadingUsers] = useState(false);

    const [userDetails, setUserDetails] = useState<any>(null);

    useEffect(() => {
        const storedDetails = localStorage.getItem('UserDetails');
        if (storedDetails) {
            setUserDetails(JSON.parse(storedDetails));
        }
    }, []);

    // Fetch all coupons
    useEffect(() => {
        const fetchCoupons = async () => {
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

    // Fetch users when modal opens
    const fetchUsers = async (couponId: string) => {
        try {
            setLoadingUsers(true);
            const response = await getAllActiveUser(couponId); // Use couponId parameter
            if (response?.isSuccessful && response.data) {
                setUsers(response.data.map((user: any) => ({
                    id: user.id,
                    firstName: user.firstName,
                    lastName: user.lastName,
                    email: user.email
                })));
            }
        } catch (error) {
            console.error('Failed to fetch users:', error);
            SweetAlertService.error('Failed to load users');
        } finally {
            setLoadingUsers(false);
        }
    };

    // Open modal for adding user IDs
    const openAddUserModal = (coupon: Coupon) => {
        setSelectedCoupon(coupon);
        setSelectedUserIds(coupon.userId || []);
        setSearchTerm("");
        fetchUsers(coupon.id); // Pass coupon.id as parameter
        setShowModal(true);
    };

    // Close modal
    const closeModal = () => {
        setShowModal(false);
        setSelectedCoupon(null);
        setSelectedUserIds([]);
        setSearchTerm("");
    };

    // Assign users to private coupon
    const assignUsersToCoupon = async () => {
        if (!selectedCoupon || selectedUserIds.length === 0) {
            SweetAlertService.error('Please select at least one user');
            return;
        }

        try {
            setAssigning(true);
            const payload = {
                couponId: selectedCoupon.id,
                userIds: selectedUserIds
            };

            const response = await AssignPrivateCoupon(payload);

            if (response?.isSuccessful) {
                SweetAlertService.success({
                    message: response?.messageDetail?.message || 'Users assigned successfully'
                });

                // Update local state
                setCouponsList(prev =>
                    prev.map(coupon =>
                        coupon.id === selectedCoupon.id
                            ? { ...coupon, userId: selectedUserIds }
                            : coupon
                    )
                );

                closeModal();
            } else {
                SweetAlertService.error(response?.messageDetail?.message || 'Failed to assign users');
            }
        } catch (error) {
            console.error('Failed to assign users:', error);
            SweetAlertService.error('An error occurred while assigning users');
        } finally {
            setAssigning(false);
        }
    };

    // Filter users based on search term
    const filteredUsers = useMemo(() => {
        return users.filter(user =>
            `${user.firstName} ${user.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.email.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [users, searchTerm]);

    // Handle checkbox change
    const handleCheckboxChange = (userId: string) => {
        const isSelected = selectedUserIds.includes(userId);
        if (isSelected) {
            setSelectedUserIds(selectedUserIds.filter(id => id !== userId));
        } else {
            setSelectedUserIds([...selectedUserIds, userId]);
        }
    };

    // Select all filtered users
    const handleSelectAll = () => {
        if (selectedUserIds.length === filteredUsers.length) {
            setSelectedUserIds([]);
        } else {
            const allUserIds = filteredUsers.map(user => user.id);
            setSelectedUserIds(allUserIds);
        }
    };

    // Clear all selections
    const handleClearAll = () => {
        setSelectedUserIds([]);
    };

    // Filter coupons based on search queries
    const filteredCoupons = useMemo(() => {
        return couponsList.filter((item) => {
            const queryMatch =
                searchQuery.trim() === "" ||
                item.code?.toLowerCase().includes(searchQuery.toLowerCase());

            const businessMatch =
                businessQuery.trim() === "" ||
                item.businessName?.toLowerCase().includes(businessQuery.toLowerCase());

            return queryMatch && businessMatch;
        });
    }, [couponsList, searchQuery, businessQuery]);

    // Pagination
    const totalPages = Math.ceil(filteredCoupons.length / itemsPerPage);
    const currentCoupons = useMemo(() => {
        const startIndex = (currentPage - 1) * itemsPerPage;
        return filteredCoupons.slice(startIndex, startIndex + itemsPerPage);
    }, [filteredCoupons, currentPage, itemsPerPage]);

    const handleSearch = () => {
        setLoading(true);
        setTimeout(() => setLoading(false), 300);
        setCurrentPage(1);
    };

    const handleStatusChange = async (
        couponId: string,
        currentStatusId: string,
        nextStatusName: "Active" | "Inactive"
    ) => {
        try {
            // Find the next statusId dynamically based on the nextStatusName
            const statusIdMap: Record<string, string> = {
                "Active": "68d50db3822cbda3c5786d74",
                "Inactive": "68d50dba822cbda3c5786d75",
                "Expire": "68d50da1822cbda3c5786d73",
            };

            const newStatusId = statusIdMap[nextStatusName];

            const response = await updateCouponStatus(couponId, newStatusId);

            if (response?.isSuccessful) {
                SweetAlertService.success({
                    message: response?.messageDetail?.message || "Status updated successfully",
                });

                // update UI
                setCouponsList(prev =>
                    prev.map(coupon =>
                        coupon.id === couponId
                            ? { ...coupon, statusId: newStatusId, statusName: nextStatusName }
                            : coupon
                    )
                );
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

    const EditCoupon = (id: string, businessId: string, businessName: string) => {
        router.push(
            `/business-coupons?couponId=${id}&businessId=${businessId}&businessName=${businessName}`
        );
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

                                <div className="dashHeader p-xl-5 p-4 d-flex justify-content-between align-items-center flex-wrap gap-3">
                                    <h3 className="fw-medium mb-0">Coupon List</h3>

                                    <div className="d-flex align-items-center gap-2 flex-wrap">
                                        {/* <input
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
                                        /> */}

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
                                                            <div className="mngListings d-flex align-items-center justify-content-between flex-wrap">
                                                                <div className="d-flex align-items-center gap-3 flex-wrap">
                                                                    <div className="mngListings-thumb">
                                                                        <figure className="m-0">
                                                                            <Image
                                                                                src={item.couponImage || fallbackImage}
                                                                                alt={`${item.code} coupon for ${item.businessName}`}
                                                                                width={200}
                                                                                height={120}
                                                                                className="img-fluid rounded"
                                                                                unoptimized
                                                                            />
                                                                        </figure>
                                                                    </div>

                                                                    <div className="mngListings-caps">
                                                                        {/* Coupon Title */}
                                                                        <h5 className="mnglstTitle mb-1 fw-semibold text-dark">
                                                                            {item.title || "Untitled Coupon"}
                                                                        </h5>

                                                                        {/* Business Name */}
                                                                        <div className="text-muted small mb-1">
                                                                            <i className="bi bi-shop me-1"></i>
                                                                            {item.businessName || "—"}
                                                                        </div>

                                                                        {/* Coupon Code */}
                                                                        {/* <div className="mb-1">
                                                                            <span
                                                                                style={{
                                                                                    background: "#f1f3f5",
                                                                                    padding: "2px 10px",
                                                                                    borderRadius: "6px",
                                                                                    fontSize: "0.8rem",
                                                                                    fontWeight: 600,
                                                                                    letterSpacing: "0.5px",
                                                                                }}
                                                                            >
                                                                                {item.code}
                                                                            </span>
                                                                        </div> */}

                                                                        {/* Discount */}
                                                                        <div className="fw-semibold text-success mb-2">
                                                                            {formatDiscount(item)}
                                                                        </div>

                                                                        <div className="fw-semibold text-muted mb-2">
                                                                            {item.currentRedemptionCount} of {item.maxRedemptionCount} coupons redeemed
                                                                        </div>


                                                                        {/* Status + Private Badge */}
                                                                        <div className="d-flex align-items-center gap-2 flex-wrap">
                                                                            <span
                                                                                className="badge"
                                                                                style={{
                                                                                    backgroundColor:
                                                                                        item.statusName === "Active"
                                                                                            ? "#d4edda"
                                                                                            : item.statusName === "Inactive"
                                                                                                ? "#f8d7da"
                                                                                                : "#fff3cd",
                                                                                    color:
                                                                                        item.statusName === "Active"
                                                                                            ? "#155724"
                                                                                            : item.statusName === "Inactive"
                                                                                                ? "#721c24"
                                                                                                : "#856404",
                                                                                    fontSize: "0.75rem",
                                                                                }}
                                                                            >
                                                                                {item.statusName}
                                                                            </span>

                                                                            {item.isPrivate && (
                                                                                <span className="badge bg-info text-dark" style={{ fontSize: "0.75rem" }}>
                                                                                    Private
                                                                                </span>
                                                                            )}
                                                                        </div>

                                                                        {/* Show assigned users count */}
                                                                        {item.isPrivate && item.userId && item.userId.length > 0 && (
                                                                            <div className="mt-1">
                                                                                <small className="text-muted">
                                                                                    {item.userId.length} user{item.userId.length !== 1 ? 's' : ''} assigned
                                                                                </small>
                                                                            </div>
                                                                        )}
                                                                    </div>
                                                                </div>

                                                                {/* Actions */}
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
                                                                        {item.statusName === "Active" && (
                                                                            <li>
                                                                                <button
                                                                                    className="dropdown-item"
                                                                                    onClick={() => handleStatusChange(item.id, item.statusId!, "Inactive")}
                                                                                >
                                                                                    <BsX className="me-1" /> Deactivate
                                                                                </button>
                                                                            </li>
                                                                        )}

                                                                        {item.statusName === "Inactive" && (
                                                                            <li>
                                                                                <button
                                                                                    className="dropdown-item"
                                                                                    onClick={() => handleStatusChange(item.id, item.statusId!, "Active")}
                                                                                >
                                                                                    <BsCheck2 className="me-1" /> Activate
                                                                                </button>
                                                                            </li>
                                                                        )}

                                                                        {item.statusName === "Expire" && (
                                                                            <li>
                                                                                <span className="dropdown-item text-muted" onClick={() => EditCoupon(item.id, item.businessId, item.businessName)}>
                                                                                    Edit Coupon
                                                                                </span>
                                                                            </li>
                                                                        )}

                                                                        {item.isPrivate && (
                                                                            <li>
                                                                                <button
                                                                                    className="dropdown-item text-muted"
                                                                                    onClick={() => openAddUserModal(item)}
                                                                                >
                                                                                    Add/Edit User IDs
                                                                                </button>
                                                                            </li>
                                                                        )}
                                                                    </ul>
                                                                </div>
                                                            </div>
                                                        </li>
                                                    ))
                                                ) : (
                                                    <li className="p-3 text-muted">No coupons found</li>
                                                )}
                                            </ul>

                                            {/* Pagination */}
                                            {totalPages > 1 && (
                                                <div className="row justify-content-center mt-5 mb-3">
                                                    <div className="col-12">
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

                                    <div className="row align-items-start g-4 mt-4">
                                        <div className="col-12">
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

            {/* Modal for Assigning Users */}
            {showModal && selectedCoupon && (
                <div className="modal fade show d-block" tabIndex={-1} style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                    <div className="modal-dialog modal-lg modal-dialog-centered">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">
                                    Assign Users to Private Coupon
                                </h5>
                                <button
                                    type="button"
                                    className="btn-close"
                                    onClick={closeModal}
                                    disabled={assigning}
                                ></button>
                            </div>

                            <div className="modal-body">
                                <div className="mb-3">
                                    <h6>Coupon: <span className="text-primary">{selectedCoupon.code}</span></h6>
                                    <p className="mb-0">Business: {selectedCoupon.businessName}</p>
                                    <small className="text-muted">
                                        {selectedUserIds.length} user{selectedUserIds.length !== 1 ? 's' : ''} selected
                                    </small>
                                </div>

                                <div className="mb-3">
                                    <div className="input-group">
                                        <span className="input-group-text">
                                            <BsSearch />
                                        </span>
                                        <input
                                            type="text"
                                            className="form-control"
                                            placeholder="Search users by name or email..."
                                            value={searchTerm}
                                            onChange={(e) => setSearchTerm(e.target.value)}
                                        />
                                    </div>
                                </div>

                                <div className="d-flex justify-content-between mb-3">
                                    <button
                                        type="button"
                                        className="btn btn-sm btn-outline-primary"
                                        onClick={handleSelectAll}
                                    >
                                        {selectedUserIds.length === filteredUsers.length ? 'Deselect All' : 'Select All'}
                                    </button>
                                    <button
                                        type="button"
                                        className="btn btn-sm btn-outline-secondary"
                                        onClick={handleClearAll}
                                    >
                                        Clear All
                                    </button>
                                </div>

                                <div style={{ maxHeight: '300px', overflowY: 'auto', border: '1px solid #dee2e6', borderRadius: '4px' }}>
                                    {loadingUsers ? (
                                        <div className="p-3 text-center">
                                            <div className="spinner-border spinner-border-sm" role="status">
                                                <span className="visually-hidden">Loading...</span>
                                            </div>
                                            <span className="ms-2">Loading users...</span>
                                        </div>
                                    ) : filteredUsers.length === 0 ? (
                                        <div className="p-3 text-center text-muted">
                                            {searchTerm ? 'No users found matching your search' : 'No users available'}
                                        </div>
                                    ) : (
                                        filteredUsers.map(user => {
                                            const isSelected = selectedUserIds.includes(user.id);
                                            return (
                                                <div
                                                    key={user.id}
                                                    className={`d-flex align-items-center p-2 border-bottom ${isSelected ? 'bg-light' : ''}`}
                                                    onClick={() => handleCheckboxChange(user.id)}
                                                    style={{ cursor: 'pointer' }}
                                                >
                                                    <div className="form-check m-0">
                                                        <input
                                                            type="checkbox"
                                                            className="form-check-input me-2"
                                                            id={`modal-user-${user.id}`}
                                                            checked={isSelected}
                                                            onChange={() => handleCheckboxChange(user.id)}
                                                            onClick={(e) => e.stopPropagation()}
                                                        />
                                                        <label className="form-check-label" htmlFor={`modal-user-${user.id}`}>
                                                            <div className="fw-medium">{user.firstName} {user.lastName}</div>
                                                            <div className="text-muted small">{user.email}</div>
                                                        </label>
                                                    </div>
                                                </div>
                                            );
                                        })
                                    )}
                                </div>
                            </div>

                            <div className="modal-footer">
                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={closeModal}
                                    disabled={assigning}
                                >
                                    Cancel
                                </button>
                                <button
                                    type="button"
                                    className="btn btn-primary"
                                    onClick={assignUsersToCoupon}
                                    disabled={assigning || selectedUserIds.length === 0}
                                >
                                    {assigning ? (
                                        <>
                                            <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                                            Assigning...
                                        </>
                                    ) : (
                                        'Assign Users'
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Modal backdrop */}
            {showModal && <div className="modal-backdrop fade show"></div>}
        </>
    );
}