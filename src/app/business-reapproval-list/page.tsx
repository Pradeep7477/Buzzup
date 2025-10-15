'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import AdminNavbar from '../components/navbar/admin-navbar';
import AdminSidebar from '../components/admin/admin-sidebar';
import BackToTop from '../components/back-to-top';
import { BsCheck2, BsCheck2Circle, BsFileText, BsGearFill, BsPatchCheck, BsPatchPlus, BsSend, BsStarFill, BsStarHalf, BsX } from 'react-icons/bs';
import { FaArrowLeft, FaArrowRight, FaHeart } from 'react-icons/fa6';
import SweetAlertService from '../services/SweetAlertService';
import { AxiosError } from "axios";
const falbackImage = '/img/black-bacardi.jpeg'
import adminServices from '../services/admin-services';


const getStatusIcon = (label: string) => {
  switch (label?.toLowerCase()) {
    case "live":
      return <BsPatchCheck className="me-1" />;
    case "draft":
      return <BsFileText className="me-1" />;
    case "Reject":
      return <BsX className="me-1" />;
    case "Approve":
      return <BsCheck2 className="me-1" />;
    case "Pending":
      return <BsSend className="me-1" />;
    default:
      return null;
  }
};

interface Business {
  id: string;
  name: string;
  logoImageUri: string;
  businessAddress: {
    city: string;
  };
  featuresId: string[];
  statusName: string,
  businessId: string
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
        const res = await adminServices.GetBusinessChangeRequestStatusList();
        setStatusList(res.data || []);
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
        const response = await adminServices.GetChangeBusinessRequestList(currentPage, itemsPerPage);

        setBusinesses(response.data.getBusinessChangeRequestListDtos || []); // API records
        setTotalPages(Math.ceil(response?.data?.count / itemsPerPage)); // API count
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


  const handleStatusChange = async (statusValue: string, businessId: string, businessReqId: string) => {
    debugger
    try {
      const response = await adminServices.ApplyOrRejectBusinessChange(statusValue, businessId, businessReqId);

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
      const data = await adminServices.GetChangeBusinessRequestList(currentPage, itemsPerPage);
      setBusinesses(data.data.getBusinessChangeRequestListDtos || []); // API records
      setTotalPages(Math.ceil(data?.data?.businessListCount / itemsPerPage)); // API count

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
                                              src={item?.logoImageUri || falbackImage}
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
                                            {item?.statusName && (
                                              <span
                                                style={{
                                                  display: "inline-block",
                                                  padding: "0.2rem 0.6rem",
                                                  borderRadius: "20px",
                                                  fontSize: "0.8rem",
                                                  fontWeight: 600,
                                                  marginTop: "0.25rem",
                                                  backgroundColor:
                                                    item.statusName === "Reject"
                                                      ? "#f8d7da"
                                                      : item.statusName === "Approve"
                                                        ? "#d1ecf1"
                                                        : item.statusName === "Pending"
                                                          ? "#fff3cd"
                                                          : "#e2e3e5", // 🔹 default background

                                                  color:
                                                    item.statusName === "Reject"
                                                      ? "#721c24"
                                                      : item.statusName === "Approve"
                                                        ? "#0c5460"
                                                        : item.statusName === "Pending"
                                                          ? "#856404"
                                                          : "#383d41", // 🔹 default text color
                                                }}
                                              >
                                                {item.statusName}
                                              </span>
                                            )}
                                          </div>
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
                                              <li>
                                                <Link
                                                  className="dropdown-item"
                                                  href={`/view-business-details?id=${item.id}`}
                                                >
                                                  <BsCheck2Circle className="me-1" /> View
                                                </Link>
                                              </li>

                                              {/* Filtered Status Actions */}
                                              {statusList
                                                .filter((status: any) => {
                                                  const label = (status?.name || "").trim().toLowerCase();
                                                  const currentStatus = (item?.statusName || "").trim().toLowerCase();

                                                  // 1. Hide Pending always
                                                  if (label === "pending") return false;

                                                  // 2. If current row is Approved or Rejected → hide Approve & Reject
                                                  if (["approved", "approve", "rejected", "reject"].includes(currentStatus) &&
                                                    ["approve", "reject"].includes(label)) {
                                                    return false;
                                                  }

                                                  return true; // otherwise show
                                                })
                                                .map((status: any) => (
                                                  <li key={status.id}>
                                                    <button
                                                      className={`dropdown-item ${status.name?.toLowerCase() === "reject" ? "text-danger" : ""}`}
                                                      onClick={() =>
                                                        handleStatusChange(status.id, item.businessId, item.id)
                                                      }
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
