'use client';
import React, { useState, useEffect, Suspense } from 'react';
import { BsX, BsPatchPlus, BsStarFill, BsStarHalf, BsStar, BsCheck, BsXLg, BsCheckLg } from 'react-icons/bs';
import endUserServices from '../services/endUser-services';
import SweetAlertService from '../services/SweetAlertService';
import NavbarLight from '../components/navbar/navbar-light';
import BackToTop from '../components/back-to-top';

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
const [businessList, setBusinessList] = useState<Business[]>([]);
const [comparisonData, setComparisonData] = useState<Business[]>([]);
const [compareStores, setCompareStores] = useState<string[]>([]);
const [isModalOpen, setIsModalOpen] = useState(false);
const [loading, setLoading] = useState(true);
const [error, setError] = useState<string | null>(null);

// ----- Central Compare Handler -----
const updateCompareStores = async (updatedList: string[]) => {
  if (updatedList.length === 0) {
    localStorage.removeItem("CompareStores");
    setCompareStores([]);
    setComparisonData([]);
    setError("No stores in comparison.");
  } else {
    localStorage.setItem("CompareStores", JSON.stringify(updatedList));
    setCompareStores(updatedList);
    setError(null);

    // Fetch comparison data for updated list
    try {
      setLoading(true);
      const response = await endUserServices.compareBusiness(updatedList);
      setComparisonData(response.data || []);
    } catch (err) {
      console.error("Failed to fetch comparison data:", err);
      SweetAlertService.error("Failed to load comparison data.");
    } finally {
      setLoading(false);
    }
  }

  window.dispatchEvent(
    new StorageEvent("storage", {
      key: "CompareStores",
      newValue: updatedList.length > 0 ? JSON.stringify(updatedList) : null,
    })
  );
};

// ----- Initial Fetch of Comparison Stores -----
useEffect(() => {
  const fetchComparisonStores = async () => {
    const storedCompare = localStorage.getItem("CompareStores");
    if (!storedCompare) {
      setError("No stores in comparison.");
      setLoading(false);
      return;
    }

    const storeIds: string[] = JSON.parse(storedCompare);
    if (storeIds.length === 0) {
      setError("No stores in comparison.");
      setLoading(false);
      return;
    }

    setCompareStores(storeIds);
    await updateCompareStores(storeIds);
  };

  fetchComparisonStores();
}, []);

// ----- Fetch All Businesses -----
useEffect(() => {
  const fetchBusinessList = async () => {
    try {
      const response = await endUserServices.getAllPublishBusinessList();
      setBusinessList(response.data || []);
    } catch (err) {
      console.error("Error fetching business list:", err);
    }
  };

  fetchBusinessList();
}, []);


// ----- Explicit Remove -----
const handleRemoveStore = (id: string) => {
  const updatedList = compareStores.filter((sid) => sid !== id);
  updateCompareStores(updatedList);
};

// ----- Explicit Add (with modal) -----
const handleSelectStore = (selectedId: string) => {
  if (compareStores.includes(selectedId)) {
    SweetAlertService.warning({ message: "Store already in comparison" });
    return;
  }

  if (compareStores.length >= 4) {
    SweetAlertService.warning({ message: "You can only compare up to 4 stores!" });
    return;
  }

  const updatedList = [...compareStores, selectedId];
  updateCompareStores(updatedList);
  setIsModalOpen(false);
};

// ----- Render Stars -----
const renderStars = (rating: number) => {
  const stars = [];
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 !== 0;

  for (let i = 0; i < fullStars; i++) stars.push(<BsStarFill key={i} className="text-warning" />);
  if (hasHalfStar) stars.push(<BsStarHalf key="half" className="text-warning" />);
  const emptyStars = 5 - Math.ceil(rating);
  for (let i = 0; i < emptyStars; i++) stars.push(<BsStar key={`empty-${i}`} className="text-muted" />);

  return stars;
};

// ----- Column Width -----
const getColumnWidth = () => {
  const storeCount = Math.max(1, comparisonData.length);
  return `${100 / (storeCount + 1)}%`; // +1 for field name column
};

// ----- Comparison Fields -----
const comparisonFields = [
  { label: "About", key: "about" },
  {
    label: "Address",
    getValue: (b: Business) =>
      b?.businessAddress
        ? `${b.businessAddress.address}, ${b.businessAddress.city}, ${b.businessAddress.stateId} ${b.businessAddress.zipcode}`
        : "N/A",
  },
  {
    label: "Features",
    getValue: (b: Business) => (b?.features ? b.features.map((f) => f.featureName).join(", ") : "N/A"),
  },
  { label: "Email", key: "email" },
  { label: "Phone", key: "mobileNumber" },
  { label: "Website", key: "websiteURL" },
  {
    label: "24/7 Open",
    getValue: (b: Business) =>
      b.is24x7 ? <BsCheckLg className="text-success fs-5" /> : <BsXLg className="text-danger fs-5" />,
  },
  {
    label: "Rating",
    getValue: (b: Business) => ({ rating: b.averageRattings, users: b.noOfUsers }),
    isRating: true,
  },
  {
    label: "Coupons",
    getValue: (b: Business) =>
      b.isCoupon && b.businessCoupon && b.businessCoupon.length > 0 ? (
        <span className="badge bg-success">{b.businessCoupon.length} available</span>
      ) : (
        <span className="badge bg-secondary">No coupons</span>
      ),
  },
  {
    label: "Menu Available",
    getValue: (b: Business) => b.menuItems && b.menuItems.length > 0,
    isBoolean: true,
    subText: (b: Business) => (b.menuItems && b.menuItems.length > 0 ? `${b.menuItems.length} items` : "No menu"),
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

  if (error && comparisonData.length === 0) {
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
            <div className="user-dashboard-box bg-light">
              <div className="dashCaption p-3 p-md-4 text-center">
                <div className="alert alert-info">{error}</div>
                <button
                  className="btn btn-primary d-flex align-items-center gap-2 mx-auto"
                  onClick={() => setIsModalOpen(true)}
                >
                  <BsPatchPlus />
                  Add Stores to Compare
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Store Selection Modal */}
        {isModalOpen && (
          <div className="modal" style={{ display: "block", backgroundColor: "rgba(0,0,0,0.5)" }}>
            <div className="modal-dialog modal-lg">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">Select Stores to Compare</h5>
                  <button
                    type="button"
                    className="btn-close"
                    onClick={() => setIsModalOpen(false)}
                  ></button>
                </div>
                <div className="modal-body">
                  <div className="mb-3">
                    <small className="text-muted">
                      Select up to 4 stores to compare
                    </small>
                  </div>
                  {businessList.length > 0 ? (
                    <ul className="list-group">
                      {businessList.map((business) => (
                        <li
                          key={business.id}
                          className="list-group-item list-group-item-action d-flex align-items-center"
                          onClick={() => handleSelectStore(business.id)}
                          style={{ cursor: "pointer" }}
                        >
                          <img
                            src={business.logoImageUrl || "/img/liquor_store.jpg"}
                            alt={business.name}
                            width={50}
                            height={50}
                            className="img-fluid rounded me-3"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = "/img/liquor_store.jpg";
                            }}
                          />
                          <div className="flex-grow-1">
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
                  ) : (
                    <div className="text-center py-4">
                      <p>No stores available</p>
                    </div>
                  )}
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
          <div className="user-dashboard-box bg-light">
            <div className="dashCaption p-3 p-md-4">
              {/* Header with Add Store Button */}
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h4 className="mb-0">Store Comparison</h4>
                {comparisonData.length < 4 && (
                  <button
                    className="btn btn-primary d-flex align-items-center gap-2"
                    onClick={() => setIsModalOpen(true)}
                  >
                    <BsPatchPlus />
                    Add Store ({comparisonData.length}/4)
                  </button>
                )}
              </div>

              <div className="card rounded-3 shadow-sm">
                <div className="card-body p-0">
                  <div className="cartDetails overflow-auto">
                    <table
                      className="table align-middle"
                      style={{ border: "1px solid #dee2e6", tableLayout: "fixed" }}
                    >
                      {/* Store Headers */}
                      <thead className="table-light">
                        <tr>
                          <th
                            className="p-3 border bg-gray-50 text-left"
                            style={{ width: getColumnWidth() }}
                          >
                            Store
                          </th>
                          {comparisonData.map((business) => (
                            <th
                              key={`header-${business.id}`}
                              className="p-3 border text-center"
                              style={{ width: getColumnWidth() }}
                            >
                              <div className="text-center position-relative">
                                <button
                                  className="btn btn-sm btn-danger position-absolute"
                                  style={{ top: "-10px", right: "-10px", zIndex: 10 }}
                                  onClick={() => handleRemoveStore(business.id)}
                                >
                                  <BsX />
                                </button>
                                <img
                                  src={business.logoImageUrl || "/img/liquor_store.jpg"}
                                  alt={business.name}
                                  width={60}
                                  height={60}
                                  className="img-fluid rounded mb-2"
                                  onError={(e) => {
                                    (e.target as HTMLImageElement).src = "/img/liquor_store.jpg";
                                  }}
                                />
                                <h6 className="mb-0 text-truncate">{business.name}</h6>
                              </div>
                            </th>
                          ))}
                        </tr>
                      </thead>

                      {/* Comparison Rows */}
                      <tbody>
                        {comparisonFields.map((field, fieldIndex) => (
                          <tr key={`row-${field.label}-${fieldIndex}`}>
                            <td className="p-3 border fw-bold text-start bg-light">
                              {field.label}
                            </td>
                            {comparisonData.map((b) => (
                              <td key={`cell-${b.id}-${field.label}`} className="p-3 border text-center">
                                {field.isBoolean ? (
                                  <div>
                                    {field.getValue(b) ? (
                                      <BsCheck className="fs-4 text-success" />
                                    ) : (
                                      <BsXLg className="fs-5 text-danger" />
                                    )}
                                    {field.subText && (
                                      <div className="small text-muted mt-1">
                                        {field.subText(b)}
                                      </div>
                                    )}
                                  </div>
                                ) : field.isRating ? (
                                  <div>
                                    <div className="d-flex justify-content-center gap-1 mb-1">
                                      {renderStars(field.getValue(b).rating)}
                                    </div>
                                    <small className="text-muted">
                                      {field.getValue(b).rating} ({field.getValue(b).users} users)
                                    </small>
                                  </div>
                                ) : (
                                  <div className="text-break">
                                    {field.getValue
                                      ? field.getValue(b)
                                      : (b as any)[field.key] || "N/A"}
                                  </div>
                                )}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>

                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Store Selection Modal */}
      {isModalOpen && (
        <div className="modal" style={{ display: "block", backgroundColor: "rgba(0,0,0,0.5)" }}>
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
                <div className="mb-3">
                  <small className="text-muted">
                    Currently comparing {comparisonData.length} of 4 stores
                  </small>
                </div>
                {businessList.filter(business => !comparisonData.find(comp => comp.id === business.id)).length > 0 ? (
                  <ul className="list-group">
                    {businessList
                      .filter(business => !comparisonData.find(comp => comp.id === business.id))
                      .map((business) => (
                        <li
                          key={business.id}
                          className="list-group-item list-group-item-action d-flex align-items-center"
                          onClick={() => handleSelectStore(business.id)}
                          style={{ cursor: "pointer" }}
                        >
                          <img
                            src={business.logoImageUrl || "/img/liquor_store.jpg"}
                            alt={business.name}
                            width={50}
                            height={50}
                            className="img-fluid rounded me-3"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = "/img/liquor_store.jpg";
                            }}
                          />
                          <div className="flex-grow-1">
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
                ) : (
                  <div className="text-center py-4">
                    <p>No more stores available to add</p>
                  </div>
                )}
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
  );
}