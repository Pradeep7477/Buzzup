'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

import AdminNavbar from '../components/navbar/admin-navbar';
import AdminSidebar from '../components/admin/admin-sidebar';
import BackToTop from '../components/back-to-top';

import { BsCheck2, BsCheck2Circle, BsFileText, BsGearFill, BsPatchCheck, BsPatchPlus, BsSend, BsStarFill, BsStarHalf, BsX } from 'react-icons/bs';
import { FaArrowLeft, FaArrowRight, FaHeart } from 'react-icons/fa6';

import { getBusinessList } from '../services/business-services';
import { GetBusinessClaimStatusList, GetBusinessStatusList, GetClaimBusinessList, ProcessBusinessClaims } from '../services/admin-services';
import { UpdateBusinessStatus } from '../services/admin-services';
import SweetAlertService from '../services/SweetAlertService';
import { AxiosError } from "axios";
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
    name: string;
    logoImageUrl: string;
    businessAddress: {
        city: string;
    };
    featuresId: string[];
    businessStatusName: string
}

export default function MyListings() {
    const [businesses, setBusinesses] = useState<Business[]>([]);
    const [statusList, setStatusList] = useState<any[]>([]);
    const [locationQuery, setLocationQuery] = useState("");
    const [loading, setLoading] = useState(false);
    const [claims, setClaims] = useState<any[]>([]);
    const [userDetails, setUserDetails] = useState<any>(null);
    useEffect(() => {
        const storedDetails = localStorage.getItem('UserDetails');
        if (storedDetails) {
            setUserDetails(JSON.parse(storedDetails));
        }
    }, []);


    // Fetch claim business list
    useEffect(() => {
        const fetchClaims = async () => {
            try {
                setLoading(true);
                const response = await GetClaimBusinessList(); // API should return claim business array
                setClaims(response || []);
            } catch (error) {
                console.error("Failed to fetch claim businesses:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchClaims();
    }, []);

    // Fetch status list
    useEffect(() => {
        const fetchStatusList = async () => {
            try {
                const res = await GetBusinessClaimStatusList();
                setStatusList(res || []);
            } catch (error) {
                console.error("Failed to fetch status list:", error);
            }
        };
        fetchStatusList();
    }, []);



    const handleSearch = () => {
        setLoading(true);
        setTimeout(() => setLoading(false), 300); // simulate short delay
    };


    const handleStatusChange = async (claimId: string, statusId: string) => {
        const processBusinessPayload: any = {
            businessClaimId: claimId,
            businessClaimStatusId: statusId
        }
        try {

            const response = await ProcessBusinessClaims(processBusinessPayload);

            if (response?.isSuccessful) {
                SweetAlertService.success({
                    message: response?.messageDetail?.message || "Status updated successfully",
                });

                // Update claim in local state instantly
                setClaims((prevClaims) =>
                    prevClaims.map((claim) =>
                        claim.id === claimId
                            ? {
                                ...claim,
                                businessClaimStatusId: statusId,
                                businessClaimStatusName:
                                    statusList.find((s) => s.id === statusId)?.name || claim.businessClaimStatusName,
                            }
                            : claim
                    )
                );
            } else {
                SweetAlertService.failed({
                    data: { message: response?.messageDetail?.message || "" },
                    message: response?.messageDetail?.message || "Failed to update business status",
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
                                    <h3 className="fw-medium mb-0">Claim Business List</h3>


                                </div>
                                <div className="dashCaption p-xl-5 p-3 p-md-4">
                                    <div className="row align-items-start g-4 mb-lg-5 mb-4">
                                        <div className="col-xl-12 col-lg-12 col-md-12">
                                            <div className="card rounded-3 shadow-sm">
                                                <div className="card-header px-4 py-3">
                                                    <h4 className="m-0">Manage Business List</h4>
                                                </div>
                                                <div className="card-body p-0">
                                                    <ul className="dashboardListgroup">
                                                        {claims.map((item) => (
                                                            <li key={item.id}>
                                                                <div className="mngListings">
                                                                    <div className="d-flex align-items-center justify-content-start gap-3 flex-wrap">

                                                                        {/* Left: Claim Info */}
                                                                        <div className="mngListinfirst">
                                                                            <h5 className="mnglstTitle">{item?.businessname}</h5>
                                                                            <span>{item?.city}, {item?.state}</span>
                                                                            <p className="m-0 small text-muted">
                                                                                Claimed By: {item?.firstName} {item?.lastName} ({item?.email})
                                                                            </p>
                                                                            <p className="m-0 small text-muted">Phone: {item?.phoneNumber}</p>
                                                                            <p className="m-0 small text-muted">Comments: {item?.comments}</p>

                                                                            {/* Status Badge */}
                                                                            <div className="mt-2">
                                                                                <span
                                                                                    style={{
                                                                                        display: 'inline-block',
                                                                                        padding: '0.2rem 0.6rem',
                                                                                        borderRadius: '20px',
                                                                                        fontSize: '0.8rem',
                                                                                        fontWeight: 600,
                                                                                        backgroundColor:
                                                                                            item.businessClaimStatusName === 'Approve'
                                                                                                ? '#d4edda'
                                                                                                : item.businessClaimStatusName === 'Pending'
                                                                                                    ? '#fff3cd'
                                                                                                    : item.businessClaimStatusName === 'Reject'
                                                                                                        ? '#f8d7da'
                                                                                                        : item.businessClaimStatusName === 'Deleted'
                                                                                                            ? '#e2e3e5'
                                                                                                            : '#f0f0f0',
                                                                                        color:
                                                                                            item.businessClaimStatusName === 'Approve'
                                                                                                ? '#155724'
                                                                                                : item.businessClaimStatusName === 'Pending'
                                                                                                    ? '#856404'
                                                                                                    : item.businessClaimStatusName === 'Reject'
                                                                                                        ? '#721c24'
                                                                                                        : item.businessClaimStatusName === 'Deleted'
                                                                                                            ? '#383d41'
                                                                                                            : '#333',
                                                                                    }}
                                                                                >
                                                                                    {item.businessClaimStatusName}
                                                                                </span>
                                                                            </div>
                                                                        </div>

                                                                        {/* Right: Actions */}
                                                                        <div className="mngListinlast">
                                                                            {/* Show dropdown ONLY if status is Pending */}
                                                                            {item.businessClaimStatusId === "68cd2291354aae3709bdf490" && (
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
                                                                                        {/* Show only Approve, Reject, Delete options */}
                                                                                        {statusList
                                                                                            .filter((status) =>
                                                                                                [
                                                                                                    "68cd22fcdd10c60fb525930a", // Approve
                                                                                                    "68cd22e7dd10c60fb5259308", // Reject
                                                                                                    "68cd22f0dd10c60fb5259309", // Deleted
                                                                                                ].includes(status.id)
                                                                                            )
                                                                                            .map((status) => (
                                                                                                <li key={status.id}>
                                                                                                    <button
                                                                                                        className="dropdown-item"
                                                                                                        onClick={() => handleStatusChange(item.id, status.id)}
                                                                                                    >
                                                                                                        {status.name}
                                                                                                    </button>
                                                                                                </li>
                                                                                            ))}
                                                                                    </ul>
                                                                                </div>
                                                                            )}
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
