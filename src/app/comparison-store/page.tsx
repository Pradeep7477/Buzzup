'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import AdminNavbar from '../components/navbar/admin-navbar';
import BackToTop from '../components/back-to-top';
import { BsX, BsXLg, BsPatchPlus, BsStarFill, BsStarHalf, BsStar } from 'react-icons/bs';
import { FaHeart } from 'react-icons/fa6';
import AdminSidebar from '../components/admin/admin-sidebar';
import endUserServices from '../services/endUser-services';
import { useRouter, useSearchParams } from 'next/navigation';
import { useParams } from 'next/navigation';
import { Suspense } from 'react';
import SweetAlertService from '../services/SweetAlertService';
import NavbarLight from '../components/navbar/navbar-light';


interface BusinessAddress {
  address: string;
  city: string;
  stateId: string;
  countryId: string;
  zipcode: string;
  longitude: number;
  latitude: number;
}

interface Feature {
  id: string;
  featureName: string;
}

interface Business {
  id: string;
  name: string;
  about: string;
  keywords: string;
  businessTypeId: string;
  firstName: string;
  lastName: string;
  email: string;
  mobileNumber: string;
  websiteURL: string;
  socialMediaURL: string;
  secondaryContactNumber: string;
  averageRattings: number;
  noOfUsers: number;
  businessAddress: BusinessAddress;
  logoImageUrl: string;
  backgroundImage: string;
  features: Feature[];
  is24x7: boolean;
  galleryImage: string[];
  workingHours: {
    day: string;
    openingTime: string;
    closingTime: string;
  }[];
  menuItems: {
    categoryId: string;
    itemName: string;
    menuImage: string;
    itemPrice: number;
  }[];
  isCoupon: boolean;
  businessCoupon: {
    id: string;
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
  }[];
}


export default function BusinessComparison() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <BusinessComparisonContent />
    </Suspense>
  );
}

function BusinessComparisonContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialStoreId = searchParams.get('id');
  console.log('id =>', initialStoreId)


  const [businessList, setBusinessList] = useState<Business[]>([]);
  const [comparisonData, setComparisonData] = useState<[Business | null, Business | null]>([null, null]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isComparing, setIsComparing] = useState(false);

  // Fetch initial store data
  useEffect(() => {
    const fetchInitialStore = async () => {
      if (!initialStoreId) {
        setError('No store ID provided in URL');
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const response = await endUserServices.compareBusiness([initialStoreId]);
        if (response.data && response.data.length > 0) {
          setComparisonData([response.data[0], null]);
        } else {
          setError('Initial store not found');
        }
      } catch (err) {
        setError('Failed to load initial store data');
        console.error('Error fetching initial store:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchInitialStore();
  }, [initialStoreId]);

  // Fetch business list for modal
  useEffect(() => {
    const fetchBusinessList = async () => {
      try {
        const response = await endUserServices.getAllPublishBusinessList();
        setBusinessList(response.data);
      } catch (err) {
        console.error('Error fetching business list:', err);
      }
    };

    fetchBusinessList();
  }, []);

  const handleAddStore = () => {
    setIsModalOpen(true);
  };

  const handleSelectStore = async (selectedId: string) => {
    setIsModalOpen(false);

    if (!initialStoreId) return;

    try {
      setLoading(true);
      const response = await endUserServices.compareBusiness([initialStoreId, selectedId]);
      if (response.data && response.data.length === 2) {
        setComparisonData([response.data[0], response.data[1]]);
      }
    } catch (err) {
      SweetAlertService.error('Failed to compare stores');
      console.error('Error comparing businesses:', err);
    } finally {
      setLoading(false);
    }
  };

  const comparisonFields = [
    { label: 'Name', key: 'name' },
    { label: 'About', key: 'about' },
    {
      label: 'Address',
      getValue: (business: Business | null) =>
        business?.businessAddress
          ? `${business.businessAddress.address}, ${business.businessAddress.city}, ${business.businessAddress.stateId} ${business.businessAddress.zipcode}`
          : 'N/A'
    },
    {
      label: 'Features',
      getValue: (business: Business | null) =>
        business?.features ? `${business.features.length} features` : 'N/A'
    },
    { label: 'Email', key: 'email' },
    { label: 'Phone', key: 'mobileNumber' },
    { label: 'Website', key: 'websiteURL' },
    { label: '24/7 Open', key: 'is24x7', format: (val: boolean) => val ? 'Yes' : 'No' },
    {
      label: 'Rating',
      getValue: (business: Business | null) =>
        business ? `${business.averageRattings} (${business.noOfUsers} users)` : 'N/A'
    },
    {
      label: 'Coupons',
      getValue: (business: Business | null) =>
        business?.isCoupon ? `${business.businessCoupon.length} available` : 'No coupons'
    },
  ];

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="alert alert-danger">{error}</div>
      </div>
    );
  }

  return (
    <>
      <NavbarLight />
      <section className="bg-cover position-relative" data-overlay="5">
        <video
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
          src="/img/Web-video chugcart.mp4"
          autoPlay
          loop
          muted
          playsInline
        />
        <div className="container">
          <div className="row justify-content-center align-items-center">
            <div className="col-xl-7 col-lg-9 col-md-12 col-sm-12">
              <div className="position-relative text-center mb-5 pt-5 pt-lg-0">
                <h1 className="text-light mt-2 xl-heading">Store Comparison</h1>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="p-0">
        <div className="container-fluid p-0">
          <div className="row user-dashboard g-0">
            <div className="col-xl-12 col-lg-12 col-md-12 pt-lg-0 pt-5">
              <div className="user-dashboard-box bg-light">
                {/* <div className="dashHeader p-xl-5 p-4 pb-xl-0 pb-0 py-lg-0 py-5">
                  <h2 className="fw-medium mb-0">Business Comparison</h2>
                </div> */}

                <div className="dashCaption p-xl-5 p-3 p-md-4">
                  <div className="row align-items-start g-4 mb-lg-5 mb-4">
                    <div className="col-xl-12 col-lg-12 col-md-12">
                      <div className="card rounded-3 shadow-sm">
                        <div className="card-body p-0">
                          <div className="cartDetails">
                            <table className="table " style={{ border: '1px solid #dee2e6' }}>
                              <thead>
                                <tr>
                                  <th className="w-1/4 p-3 border border-gray-200 bg-gray-50 text-left">Name</th>
                                  {comparisonData.map((business, index) => (
                                    <th key={index} className="w-1/8 p-3 border border-gray-200 bg-gray-50 text-center">
                                      {business ? (
                                        <div className="text-center">
                                          <img
                                            src={business.logoImageUrl || '/img/liquor_store.jpg'}
                                            alt={business.name}
                                            width={60}
                                            height={60}
                                            className="img-fluid rounded mb-2"
                                            onError={(e) => {
                                              (e.target as HTMLImageElement).src = '/img/liquor_store.jpg';
                                            }}
                                          />
                                          <h6 className="mb-0">{business.name}</h6>
                                          {/* <span className="text-muted text-sm">{business.type}</span> */}
                                        </div>
                                      ) : (

                                        <div className="text-center">
                                          <button
                                            className="btn btn-primary"
                                            onClick={handleAddStore}
                                          >
                                            <BsPatchPlus className="fs-4 mb-1" />
                                            <span className="d-block">Add a Store</span>
                                          </button>
                                        </div>
                                      )}
                                    </th>
                                  ))}
                                </tr>
                              </thead>

                              <tbody>
                                {/* Location */}
                                <tr>
                                  <td className="fw-semibold" style={{ border: '1px solid #dee2e6' }}>Location</td>
                                  {comparisonData.map((b, i) => (
                                    <td key={i} style={{ border: '1px solid #dee2e6' }}>
                                      {b?.businessAddress
                                        ? `${b.businessAddress.address}, ${b.businessAddress.city}`
                                        : 'N/A'}
                                    </td>
                                  ))}
                                </tr>

                                {/* Working Hours */}
                                <tr>
                                  <td className="fw-semibold" style={{ border: '1px solid #dee2e6' }}>Working Hours</td>
                                  {comparisonData.map((b, i) => (
                                    <td key={i} style={{ border: '1px solid #dee2e6' }}>
                                      {b?.workingHours?.length
                                        ? b.workingHours.map((wh, idx) => (
                                          <div key={idx}>{wh.day}: {wh.openingTime} - {wh.closingTime}</div>
                                        ))
                                        : 'N/A'}
                                    </td>
                                  ))}
                                </tr>
                                <tr>
                                  <td className="font-semibold p-3 border border-gray-200">Rating</td>
                                  {comparisonData.map((b, i) => (
                                    <td key={i} className="p-3 border border-gray-200">
                                      {b ? (
                                        <div className="listing-rates flex flex-col items-start">
                                          {/* Stars */}
                                          <div className="listing-rates flex items-center gap-1">
                                            {Array.from({ length: Math.floor(b.averageRattings) }).map((_, j) => (
                                              <BsStarFill
                                                key={`full-${j}`}
                                                className="text-yellow-400 w-4 h-4"
                                              />
                                            ))}
                                            {b.averageRattings % 1 >= 0.5 && (
                                              <BsStarHalf
                                                key="half"
                                                className="text-yellow-400 w-4 h-4"
                                              />
                                            )}
                                            {Array.from({ length: 5 - Math.ceil(b.averageRattings) }).map((_, j) => (
                                              <BsStar
                                                key={`empty-${j}`}
                                                className="text-gray-300 w-4 h-4"
                                              />
                                            ))}
                                          </div>

                                          {/* Rating count */}
                                          <span className="text-sm text-gray-500 mt-1">
                                            ({b.noOfUsers} Reviews)
                                          </span>
                                        </div>
                                      ) : (
                                        'N/A'
                                      )}
                                    </td>
                                  ))}
                                </tr>


                                <tr style={{ backgroundColor: '#d1e7f9' }}>
                                  <td colSpan={comparisonData.length + 1} className="fw-bold text-primary" style={{ fontSize: '1.1rem', border: '1px solid #dee2e6' }}>
                                    Coupons & Discounts
                                  </td>
                                </tr>
                                {comparisonData.map((b, i) => (
                                  <tr key={`coupon-${i}`} style={{ backgroundColor: '#e6f4fa' }}>
                                    {i === 0 && <td className="fw-semibold" style={{ border: '1px solid #dee2e6' }}>Max Discount Amount</td>}
                                    <td style={{ border: '1px solid #dee2e6', color: '#d63384', fontWeight: 'bold' }}>
                                      {b?.isCoupon && b.businessCoupon.length
                                        ? `₹${b.businessCoupon[0].maxDiscountAmount}`
                                        : 'No coupons'}
                                    </td>
                                  </tr>
                                ))}

                                {/* Features */}
                                <tr style={{ backgroundColor: '#f0d1e9' }}>
                                  <td colSpan={comparisonData.length + 1} className="fw-bold" style={{ fontSize: '1.1rem', border: '1px solid #dee2e6' }}>
                                    Features
                                  </td>
                                </tr>
                                {(() => {
                                  const allFeatureNames = Array.from(
                                    new Set(comparisonData.flatMap(b => b?.features?.map(f => f.featureName) || []))
                                  );
                                  return allFeatureNames.map((fname, idx) => (
                                    <tr key={idx}>
                                      <td className="fw-semibold" style={{ border: '1px solid #dee2e6' }}>{fname}</td>
                                      {comparisonData.map((b, i) => (
                                        <td key={i} style={{ border: '1px solid #dee2e6' }}>
                                          {b?.features?.some(f => f.featureName === fname)
                                            ? <span style={{ color: '#28a745', fontWeight: 'bold' }}>✓</span>
                                            : <span style={{ color: '#dc3545', fontWeight: 'bold' }}>✗</span>}
                                        </td>
                                      ))}
                                    </tr>
                                  ));
                                })()}

                                <tr style={{ backgroundColor: '#d1e7f9' }}>
                                  <td colSpan={comparisonData.length + 1} className="fw-bold text-primary" style={{ fontSize: '1.1rem', border: '1px solid #dee2e6' }}>
                                    Menu Items
                                  </td>
                                </tr>
                                {(() => {
                                  const allMenuItems = Array.from(
                                    new Set(comparisonData.flatMap(b => b?.menuItems?.map(m => m.itemName) || []))
                                  );
                                  return allMenuItems.map((item, idx) => (
                                    <tr key={idx}>
                                      <td className="fw-semibold" style={{ border: '1px solid #dee2e6' }}>{item}</td>
                                      {comparisonData.map((b, i) => {
                                        const match = b?.menuItems?.find(m => m.itemName === item);
                                        return (
                                          <td key={i} style={{ border: '1px solid #dee2e6' }}>
                                            {match ? `₹${match.itemPrice}` : '-'}
                                          </td>
                                        );
                                      })}
                                    </tr>

                                  ));
                                })()}
                                <tr>
                                  <td
                                    colSpan={comparisonData.length + 1}
                                    className="border border-gray-200"
                                  >
                                    <div className="flex justify-end">
                                      <button
                                        onClick={() => router.back()}
                                        className="btn btn-outline-secondary"
                                      >
                                        Back
                                      </button>
                                    </div>
                                  </td>
                                </tr>
                              </tbody>
                            </table>

                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="row align-items-start g-4">
                    <div className="col-xl-12 col-lg-12 col-md-12">
                      <p className="text-muted m-0">© {new Date().getFullYear()} Chugcart. Develop with <FaHeart className="ms-1 text-danger"></FaHeart> By <Link href="https://shreethemes.in/" target="_blank">Shreethemes</Link></p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Store Selection Modal */}
      {isModalOpen && (
        <div className="modal" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Select a Store to Compare</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setIsModalOpen(false)}
                ></button>
              </div>
              <div className="modal-body">
                <ul className="list-group">
                  {businessList
                    .filter(business => business.id !== initialStoreId)
                    .map(business => (
                      <li
                        key={business.id}
                        className="list-group-item list-group-item-action d-flex align-items-center"
                        onClick={() => handleSelectStore(business.id)}
                        style={{ cursor: 'pointer' }}
                      >
                        <img
                          src={business.logoImageUrl || '/img/liquor_store.jpg'}
                          alt={business.name}
                          width={50}
                          height={50}
                          className="img-fluid rounded me-3"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = '/img/liquor_store.jpg';
                          }}
                        />
                        <div>
                          <h6 className="mb-0">{business.name}</h6>
                          {business.businessAddress && (
                            <small className="text-muted">
                              {business.businessAddress.address}, {business.businessAddress.city}
                            </small>
                          )}
                        </div>
                      </li>
                    ))}
                </ul>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setIsModalOpen(false)}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <BackToTop />
    </>
  )
}


