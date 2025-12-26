'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

import AdminNavbar from '../components/navbar/admin-navbar';
import AdminSidebar from '../components/admin/admin-sidebar';
import BackToTop from '../components/back-to-top';

import {
  BsCheck2, BsCheck2Circle, BsFileText, BsGearFill, BsPatchCheck, BsPatchPlus, BsPencilSquare, BsSend, BsStarFill, BsStarHalf, BsX, BsPauseCircle,
  BsPlayCircle
} from 'react-icons/bs';
import { FaArrowLeft, FaArrowRight, FaHeart } from 'react-icons/fa6';

import { getBusinessList } from '../services/business-services';
import { GetBusinessStatusList, ValidateCoupon } from '../services/admin-services';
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
    case "deactivate":
      return <BsPauseCircle className="me-1 text-danger" />;

    case "activate & publish":
    case "activate and publish":
    case "publish":
      return <BsPlayCircle className="me-1 text-success" />;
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
  businessStatusName: string;
  businessStatusId: string;
}

export default function MyListings() {
  const [current, setCurrent] = useState("");
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [statusList, setStatusList] = useState<any[]>([]);

  const [searchTerm, setSearchTerm] = useState("");
  // const [currentPage, setCurrentPage] = useState(1);
  // const itemsPerPage = 5;
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const itemsPerPage = 5; // or any pageSize you want
  const [searchQuery, setSearchQuery] = useState("");
  const [locationQuery, setLocationQuery] = useState("");
  const [loading, setLoading] = useState(false);

  // Validate Coupon Modal
  const [showValidateModal, setShowValidateModal] = useState(false);
  const [validateCode, setValidateCode] = useState("");
  const [validating, setValidating] = useState(false);
  const [validatedCoupon, setValidatedCoupon] = useState<any>(null);
  const [selectedBusiness, setSelectedBusiness] = useState<Business | null>(null);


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
        const res = await GetBusinessStatusList();
        setStatusList(res || []);
      } catch (error) {
        console.error("Failed to fetch status list:", error);
      }
    };
    fetchStatusList();
  }, []);

  // Fetch business list
  useEffect(() => {
    const fetchBusinesses = async () => {

      try {
        setLoading(true);
        const response = await getBusinessList(currentPage, itemsPerPage);

        setBusinesses(response.data.getBusinessListDtos || []); // API records
        setTotalPages(Math.ceil(response?.data?.businessListCount / itemsPerPage)); // API count
      } catch (error) {
        console.error("Failed to fetch businesses:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBusinesses();
  }, [currentPage]);

  const filteredEvents = businesses.filter((item) => {
    const queryMatch =
      searchQuery.trim() === "" ||
      item?.name?.toLowerCase().includes(searchQuery.toLowerCase());

    const locationMatch =
      locationQuery.trim() === "" ||
      item?.businessAddress?.city?.toLowerCase().includes(locationQuery.toLowerCase());

    return queryMatch && locationMatch;
  });



  const handleSearch = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 300); // simulate short delay
  };


  const handleStatusChange = async (businessId: string, statusValue: string) => {
    try {
      const response = await UpdateBusinessStatus(businessId, statusValue);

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
      const data = await getBusinessList(currentPage, itemsPerPage);
      setBusinesses(data.data.getBusinessListDtos || []); // API records
      setTotalPages(Math.ceil(data?.data?.businessListCount / itemsPerPage)); // API count

    } catch (err) {
      const error = err as AxiosError<any>;
      SweetAlertService.failed({
        data: { message: error?.response?.data?.messageDetail?.message || "" },
        message: "Error occurred while updating status",
      });
    }
  };

  const handleValidateCoupon = async () => {
    if (!validateCode.trim()) {
      SweetAlertService.error("Please enter coupon code");
      return;
    }

    if (!selectedBusiness?.id) {
      SweetAlertService.error("Business not found");
      return;
    }

    try {
      setValidating(true);

      const res = await ValidateCoupon(
        validateCode.trim(),
        selectedBusiness.id   // ✅ BUSINESS ID
      );

      if (res?.isSuccessful) {
        setValidatedCoupon(res.data);
        SweetAlertService.success({
          message: "Coupon validated successfully",
        });
      } else {
        setValidatedCoupon(null);
        SweetAlertService.error(
          res?.messageDetail?.message || "Invalid coupon"
        );
      }
    } catch (error: any) {
      setValidatedCoupon(null);
      SweetAlertService.error(
        error?.response?.data?.messageDetail?.message ||
        "Failed to validate coupon"
      );
    } finally {
      setValidating(false);
    }
  };



  const handleRedeemFromModal = async () => {
    try {
      // await RedeemedCoupon({ couponCode: validateCode });
      // SweetAlertService.success("Coupon redeemed successfully");
      SweetAlertService.success({
        message: "Coupon redeemed successfully",
      });

      setValidatedCoupon({
        ...validatedCoupon,
        isRedeemed: true
      });
    } catch {
      SweetAlertService.error("Failed to redeem coupon");
    }
  };

  const formatDate = (date?: string) => {
    if (!date) return "N/A";
    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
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
                {/* <div className="dashHeader p-xl-5 p-4 pb-xl-0 pb-0 py-lg-0 py-5 d-flex justify-content-between align-items-center flex-wrap">
              
                  <h2 className="fw-medium mb-0">Business List</h2>
                  <div>
                    <li className={`${current === '/business-add-listing' ? 'active' : ''}`} style={{ listStyle: 'none' }}>
                      <Link href="/business-add-listing" className="d-flex align-items-center btn btn-primary">
                        <BsPatchPlus className="me-2" /> Add Business
                      </Link>
                    </li>
                  </div>


                </div> */}





                <div className="dashHeader p-xl-5 p-4 pb-xl-0 pb-0 py-lg-0 py-5 d-flex justify-content-between align-items-center flex-wrap gap-3">
                  {/* Left Side - Title */}
                  <h3 className="fw-medium mb-0">Business List</h3>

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
                      placeholder="Search Business's ..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                    />

                    {/* Add Event Button */}
                    <Link
                      href="/business-add-listing"
                      className="d-flex align-items-center  btn-primary"
                      style={{
                        borderRadius: '50px',
                        padding: '0.5rem 1.2rem',
                        fontSize: '0.95rem',
                        lineHeight: '1.5',
                      }}
                    >
                      <BsPatchPlus className="me-2" /> Add Business
                    </Link>

                  </div>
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
                            {filteredEvents.map((item, index) => (
                              <li key={item.id}>
                                <div className="mngListings">
                                  <div className="d-flex align-items-center justify-content-start gap-3 flex-wrap">
                                    <div className="mngListinfirst">
                                      <div className="d-flex align-items-center justify-content-start gap-3 flex-wrap">
                                        <div className="mngListings-thumb">
                                          <figure className="m-0">
                                            <Image
                                              src={item?.logoImageUrl || falbackImage}
                                              width={0}
                                              height={0}
                                              sizes="100vw"
                                              style={{ width: '100%', height: 'auto' }}
                                              className="img-fluid rounded"
                                              alt={item.name}
                                            />
                                          </figure>
                                        </div>

                                        <div className="mngListings-caps">
                                          <h5 className="mnglstTitle">{item?.name}</h5>
                                          <span>{item?.businessAddress?.city}</span>

                                          {/* Status Badge */}
                                          <div className="d-flex align-items-center justify-content-start gap-2 mt-3">
                                            {item?.businessStatusName && (
                                              <span
                                                style={{
                                                  display: 'inline-block',
                                                  padding: '0.2rem 0.6rem',
                                                  borderRadius: '20px',
                                                  fontSize: '0.8rem',
                                                  fontWeight: 600,
                                                  marginTop: '0.25rem',
                                                  backgroundColor:
                                                    item.businessStatusName === 'Live'
                                                      ? '#d4edda'
                                                      : item.businessStatusName === 'Draft'
                                                        ? '#e2e3e5'
                                                        : item.businessStatusName === 'Rejected'
                                                          ? '#f8d7da'
                                                          : item.businessStatusName === 'Approved'
                                                            ? '#d1ecf1'
                                                            : item.businessStatusName === 'Submit For Approval'
                                                              ? '#fff3cd'
                                                              : item.businessStatusName === 'Publish'
                                                                ? '#c1dbffff'
                                                                : item.businessStatusName === 'Deactivate'
                                                                  ? '#ffc2c2ff'
                                                                  : '#f0f0f0',
                                                  color:
                                                    item.businessStatusName === 'Live'
                                                      ? '#155724'
                                                      : item.businessStatusName === 'Draft'
                                                        ? '#383d41'
                                                        : item.businessStatusName === 'Rejected'
                                                          ? '#721c24'
                                                          : item.businessStatusName === 'Approved'
                                                            ? '#0c5460'
                                                            : item.businessStatusName === 'Submit For Approval'
                                                              ? '#856404'
                                                              : item.businessStatusName === 'Publish'
                                                                ? '#0057b4ff'
                                                                : item.businessStatusName === 'Deactivate'
                                                                  ? '#be0000ff'
                                                                  : '#333',
                                                }}
                                              >
                                                {item.businessStatusName}
                                              </span>
                                            )}
                                          </div>

                                          {/* Ratings */}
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
                                        {/* <Link href={`/business-add-listing?id=${item.id}`} className="btn btn-sm btn-light-success fw-medium rounded-pill">
                                          <BsCheck2Circle className="me-1" />Edit
                                        </Link> */}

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
                                              {(
                                                userDetails?.roleId === "68907343300a1e50ba68cb59"
                                                || !(["approved", "publish"].includes((item.businessStatusName || "").trim().toLowerCase()))
                                              ) && (
                                                  <li>
                                                    <Link
                                                      className="dropdown-item"
                                                      href={`/business-add-listing?id=${item.id}`}
                                                    >
                                                      <BsCheck2Circle className="me-1" /> Edit
                                                    </Link>
                                                  </li>
                                                )}
                                              {/* Coupon Validation */}
                                            
                                              {(
                                                userDetails?.roleId === "6890735b300a1e50ba68cb5b"
                                                && (item.businessStatusId === '689d928e565cdc39febdff0f') // Update request for published business 
                                              ) && (

                                                  <li>
                                                    <button
                                                      className="dropdown-item"
                                                      onClick={() => {
                                                        setSelectedBusiness(item);
                                                        setValidateCode("");         // reset input
                                                        setValidatedCoupon(null);    // reset result
                                                        setShowValidateModal(true);  // open modal
                                                      }}
                                                    >
                                                       <BsCheck2Circle className="text-success" />   Validate Coupon
                                                       
                                                    </button>
                                                  </li>
                                                )}
                                              {/* Request For Update */}
                                              {(
                                                userDetails?.roleId === "6890735b300a1e50ba68cb5b"
                                                && (item.businessStatusId === '689d928e565cdc39febdff0f') // Update request for published business 
                                              ) && (

                                                  <li>
                                                    <Link
                                                      className="dropdown-item"
                                                      href={`/business-add-listing?id=${item.id}&mode=request-update`}
                                                    >
                                                      <BsPencilSquare className="me-1" /> Request Update
                                                    </Link>
                                                  </li>
                                                )}
                                              {item.businessStatusName !== 'Deactivate' &&
                                                item.businessStatusName !== 'Rejected' && (
                                                  <li>
                                                    <Link
                                                      className="dropdown-item"
                                                      href={`/business-coupons?id=${item.id}`}
                                                    >
                                                      <BsCheck2Circle className="me-1" /> Add Coupon
                                                    </Link>
                                                  </li>
                                                )}


                                              {/* View Reviews */}
                                              {item.businessStatusName !== 'Deactivate' &&
                                                item.businessStatusName !== 'Rejected' && (
                                                  <li>
                                                    <Link
                                                      className="dropdown-item"
                                                      href={`/review?id=${item.id}`}
                                                    >
                                                      <BsCheck2Circle className="me-1" /> View Reviews
                                                    </Link>
                                                  </li>
                                                )}

                                              {/* Dynamic status list based on role + current business status */}
                                              {statusList
                                                .filter((status: any) => {
                                                  const label = (status?.label || status?.name || "").trim().toLowerCase();
                                                  const role = userDetails?.roleId;
                                                  const currentStatus = (item.businessStatusName || "").trim().toLowerCase();

                                                  if (role === "6890735b300a1e50ba68cb5b") {
                                                    // Business Owner
                                                    if (currentStatus === "draft") {
                                                      return label.includes("submit for approval");
                                                    }
                                                    if (currentStatus === "approved") {
                                                      return label.includes("publish") || label.includes("deactivate");
                                                    }
                                                    if (currentStatus === "publish") {
                                                      return label.includes("deactivate");
                                                    }
                                                    if (currentStatus === "deactivate") {
                                                      return label.includes("publish");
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
                                                    if (currentStatus === "publish") {
                                                      return label.includes("deactivate");
                                                    }
                                                    if (currentStatus === "deactivate") {
                                                      return label.includes("publish");
                                                    }



                                                  }

                                                  return false;
                                                })
                                                .map((status: any) => {
                                                  const currentStatus = (item.businessStatusName || "").trim().toLowerCase();
                                                  const statusName = status.name;

                                                  const displayLabel =
                                                    currentStatus === "deactivate" && statusName.toLowerCase() === "publish"
                                                      ? "Activate & Publish"
                                                      : statusName;

                                                  return (
                                                    <li key={status.id}>
                                                      <button
                                                        className={`dropdown-item ${status?.label?.toLowerCase() === "rejected" ? "text-danger" : ""
                                                          }`}
                                                        onClick={() => handleStatusChange(item.id, status.id)}
                                                      >
                                                        {getStatusIcon(statusName)}
                                                        {displayLabel}
                                                      </button>
                                                    </li>
                                                  );
                                                })
                                              }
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
                            ))}
                          </ul>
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

                        </div>
                      </div>
                    </div>
                  </div>

                  {showValidateModal && (
                    <>
                      <div className="modal fade show d-block" style={{ background: "rgba(0,0,0,0.5)" }}>
                        <div className="modal-dialog modal-md modal-dialog-centered">
                          <div className="modal-content">
                            <div className="modal-header">
                              <h5 className="modal-title">Validate Coupon</h5>
                              <button
                                className="btn-close"
                                onClick={() => setShowValidateModal(false)}
                              />
                            </div>

                            <div className="modal-body">
                              <label className="form-label fw-medium">
                                Enter Coupon Code
                              </label>

                              <div className="input-group mb-3">
                                <input
                                  type="text"
                                  className="form-control text-uppercase"
                                  placeholder="e.g. SAVE200"
                                  value={validateCode}
                                  onChange={(e) => setValidateCode(e.target.value)}
                                />
                                <button
                                  className="btn btn-primary"
                                  onClick={handleValidateCoupon}
                                  disabled={validating}
                                >
                                  {validating ? "Validating..." : "Validate"}
                                </button>
                              </div>

                              {/* Validation Result */}
                              {validatedCoupon && (
                                <div className="border rounded-3 p-3 mt-3">
                                  <h6 className="fw-bold mb-1">
                                    {validatedCoupon.title}
                                  </h6>
                                  <p className="mb-1 text-muted">
                                    Min Order: ₹{validatedCoupon.minOrderAmount}
                                  </p>
                                  <p className="mb-1 text-muted">
                                    Coupon Title: ₹{validatedCoupon.couponTitle}
                                  </p>
                                  <p className="mb-2 text-muted">
                                    Expiry: {formatDate(validatedCoupon.validUntil)}
                                  </p>

                                  {validatedCoupon.isRedeemed ? (
                                    <div className="alert alert-success mb-0">
                                      Coupon already redeemed
                                    </div>
                                  ) : (
                                    <button
                                      className="btn btn-success w-100"
                                      onClick={handleRedeemFromModal}
                                    >
                                      Mark as Redeemed
                                    </button>
                                  )}
                                </div>
                              )}
                            </div>

                            <div className="modal-footer">
                              <button
                                className="btn btn-secondary"
                                onClick={() => setShowValidateModal(false)}
                              >
                                Close
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="modal-backdrop fade show"></div>
                    </>
                  )}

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
