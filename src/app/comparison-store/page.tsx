'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import AdminNavbar from '../components/navbar/admin-navbar';
import BackToTop from '../components/back-to-top';
import { BsCheck2Circle, BsStarFill, BsStarHalf, BsX, BsXLg, BsArrowLeft, BsArrowRight } from 'react-icons/bs';
import { FaHeart } from 'react-icons/fa6';
import AdminSidebar from '../components/admin/admin-sidebar';

interface Business {
  id: string;
  image: string;
  title: string;
  location: string;
  review: string;
  expired: boolean;
  type: 'Liquor Store' | 'Bar' | 'Club';
  hours: string;
  rating: number;
  priceRange: '$' | '$$' | '$$$' | '$$$$';
  offers: string[];
  facilities: {
    danceFloor: boolean;
    liveMusic: boolean;
    takeaway: boolean;
    outdoorSeating: boolean;
    happyHour: boolean;
    parking: boolean;
  };
  badges: string[];
}

const businessList: Business[] = [
  {
    id: '1',
    image: '/img/Trending-store-1.jpg',
    title: 'Premium Spirits',
    location: '123 Main St, Downtown',
    review: '124 reviews',
    expired: false,
    type: 'Liquor Store',
    hours: 'Mon-Fri: 10AM-10PM, Sat-Sun: 11AM-9PM',
    rating: 4.7,
    priceRange: '$$$',
    offers: ['10% off first purchase', 'Free delivery over $50'],
    facilities: {
      danceFloor: false,
      liveMusic: false,
      takeaway: true,
      outdoorSeating: false,
      happyHour: false,
      parking: true,
    },
    badges: ['Premium Selection'],
  },
  {
    id: '2',
    image: '/img/Trending-store-3.jpg',
    title: 'The Jazz Lounge',
    location: '456 Music Ave, Arts District',
    review: '287 reviews',
    expired: false,
    type: 'Bar',
    hours: 'Tue-Sun: 5PM-2AM',
    rating: 4.9,
    priceRange: '$$$$',
    offers: ['Happy Hour 5-7PM', 'Live jazz nights'],
    facilities: {
      danceFloor: true,
      liveMusic: true,
      takeaway: false,
      outdoorSeating: true,
      happyHour: true,
      parking: false,
    },
    badges: ['Most Popular', 'Live Music'],
  },
  {
    id: '3',
    image: '/img/Trending-store-6.jpg',
    title: 'Neon Nights',
    location: '789 Party Blvd, Entertainment Zone',
    review: '342 reviews',
    expired: false,
    type: 'Club',
    hours: 'Thu-Sat: 10PM-4AM',
    rating: 4.5,
    priceRange: '$$$',
    offers: ['Ladies Night Thursday', 'VIP Bottle Service'],
    facilities: {
      danceFloor: true,
      liveMusic: true,
      takeaway: false,
      outdoorSeating: false,
      happyHour: false,
      parking: true,
    },
    badges: ['Trending', 'VIP Experience'],
  },
];

export default function MyListings() {
  const [selectedForComparison, setSelectedForComparison] = useState<string[]>([]);
  const [isComparing, setIsComparing] = useState(false);

  const toggleComparisonSelection = (id: string) => {
    setSelectedForComparison(prev =>
      prev.includes(id)
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  const startComparison = () => {
    if (selectedForComparison.length >= 2) {
      setIsComparing(true);
    }
  };

  const renderComparisonTable = () => {
    const businessesToCompare = businessList.filter(b =>
      selectedForComparison.includes(b.id)
    );

    return (
      <div className="cartDetails">
        <table className="table" style={{ border: '1px solid #dee2e6' }}>
          <thead>
            <tr>
              <th scope="col" className="itemthumbnail" style={{ border: '1px solid #dee2e6' }}>Feature</th>
              {businessesToCompare.map(business => (
                <th key={business.id} scope="col" className="text-center" style={{ border: '1px solid #dee2e6' }}>
                  <div className="d-flex flex-column align-items-center">
                    <div className="cartThumbnail mb-2">
                      <Image
                        src={business.image}
                        width={80}
                        height={80}
                        className="img-fluid rounded"
                        alt={business.title}
                      />
                    </div>
                    <h6 className="fw-semibold mb-1">{business.title}</h6>
                    <span className="text-muted text-sm">{business.type}</span>
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            <tr >
              <td className="fw-semibold" style={{ border: '1px solid #dee2e6' }}>Location</td>
              {businessesToCompare.map(business => (
                <td key={business.id} data-label={business.title} style={{ border: '1px solid #dee2e6' }}>
                  {business.location}
                </td>
              ))}
            </tr>

            <tr >
              <td className="fw-semibold" style={{ border: '1px solid #dee2e6' }}>Hours</td>
              {businessesToCompare.map(business => (
                <td key={business.id} data-label={business.title} style={{ border: '1px solid #dee2e6' }}>
                  {business.hours}
                </td>
              ))}
            </tr>

            <tr >
              <td className="fw-semibold" style={{ border: '1px solid #dee2e6' }}>Rating</td>
              {businessesToCompare.map(business => (
                <td key={business.id} data-label={business.title} style={{ border: '1px solid #dee2e6' }}>
                  <div className="d-flex align-items-center">
                    <div className="ratingView me-2">
                      {Array.from({ length: Math.floor(business.rating) }).map((_, i) => (
                        <BsStarFill key={`full-${i}`} className='text-warning me-1' />
                      ))}
                      {business.rating % 1 >= 0.5 && (
                        <BsStarHalf className='text-warning me-1' />
                      )}
                      {Array.from({ length: 5 - Math.ceil(business.rating) }).map((_, i) => (
                        <BsStarFill key={`empty-${i}`} className='text-warning me-1 opacity-25' />
                      ))}
                    </div>
                    <span>{business.rating} ({business.review})</span>
                  </div>
                </td>
              ))}
            </tr>

            <tr >
              <td className="fw-semibold" style={{ border: '1px solid #dee2e6' }}>Price Range</td>
              {businessesToCompare.map(business => (
                <td key={business.id} data-label={business.title} style={{ border: '1px solid #dee2e6' }}>
                  {business.priceRange}
                </td>
              ))}
            </tr>

            <tr style={{ backgroundColor: '#d1e7f9' }}>
              <td colSpan={businessesToCompare.length + 1} className="fw-bold text-primary" style={{ fontSize: '1.1rem', border: '1px solid #dee2e6' }}>
                Offers
              </td>
            </tr>

            {[0, 1].map((offerIndex) => (
              <tr key={offerIndex} style={{ backgroundColor: offerIndex % 2 === 0 ? '#e6f4fa' : '#fae6f4' }}>
                <td className="fw-semibold" style={{ border: '1px solid #dee2e6' }}>Offer {offerIndex + 1}</td>
                {businessesToCompare.map(business => (
                  <td key={business.id} data-label={business.title} style={{ border: '1px solid #dee2e6' }}>
                    {business.offers[offerIndex] || '-'}
                  </td>
                ))}
              </tr>
            ))}

            <tr style={{ backgroundColor: '#f0d1e9' }}>
              <td colSpan={businessesToCompare.length + 1} className="fw-bold text-primary" style={{ fontSize: '1.1rem', border: '1px solid #dee2e6' }}>
                Facilities
              </td>
            </tr>

            <tr >
              <td className="fw-semibold" style={{ border: '1px solid #dee2e6' }}>Dance Floor</td>
              {businessesToCompare.map(business => (
                <td key={business.id} data-label={business.title} style={{ border: '1px solid #dee2e6' }}>
                  {business.facilities.danceFloor ? (
                    <span className="text-success" style={{ color: '#28a745', fontWeight: 'bold' }}>✓</span>
                  ) : (
                    <span className="text-danger" style={{ color: '#dc3545', fontWeight: 'bold' }}>✗</span>
                  )}
                </td>
              ))}
            </tr>

            <tr >
              <td className="fw-semibold" style={{ border: '1px solid #dee2e6' }}>Live Music</td>
              {businessesToCompare.map(business => (
                <td key={business.id} data-label={business.title} style={{ border: '1px solid #dee2e6' }}>
                  {business.facilities.liveMusic ? (
                    <span className="text-success" style={{ color: '#28a745', fontWeight: 'bold' }}>✓</span>
                  ) : (
                    <span className="text-danger" style={{ color: '#dc3545', fontWeight: 'bold' }}>✗</span>
                  )}
                </td>
              ))}
            </tr>

            <tr >
              <td className="fw-semibold" style={{ border: '1px solid #dee2e6' }}>Takeaway</td>
              {businessesToCompare.map(business => (
                <td key={business.id} data-label={business.title} style={{ border: '1px solid #dee2e6' }}>
                  {business.facilities.takeaway ? (
                    <span className="text-success" style={{ color: '#28a745', fontWeight: 'bold' }}>✓</span>
                  ) : (
                    <span className="text-danger" style={{ color: '#dc3545', fontWeight: 'bold' }}>✗</span>
                  )}
                </td>
              ))}
            </tr>

            <tr >
              <td className="fw-semibold" style={{ border: '1px solid #dee2e6' }}>Outdoor Seating</td>
              {businessesToCompare.map(business => (
                <td key={business.id} data-label={business.title} style={{ border: '1px solid #dee2e6' }}>
                  {business.facilities.outdoorSeating ? (
                    <span className="text-success" style={{ color: '#28a745', fontWeight: 'bold' }}>✓</span>
                  ) : (
                    <span className="text-danger" style={{ color: '#dc3545', fontWeight: 'bold' }}>✗</span>
                  )}
                </td>
              ))}
            </tr>

            <tr >
              <td className="fw-semibold" style={{ border: '1px solid #dee2e6' }}>Happy Hour</td>
              {businessesToCompare.map(business => (
                <td key={business.id} data-label={business.title} style={{ border: '1px solid #dee2e6' }}>
                  {business.facilities.happyHour ? (
                    <span className="text-success" style={{ color: '#28a745', fontWeight: 'bold' }}>✓</span>
                  ) : (
                    <span className="text-danger" style={{ color: '#dc3545', fontWeight: 'bold' }}>✗</span>
                  )}
                </td>
              ))}
            </tr>

            <tr >
              <td className="fw-semibold" style={{ border: '1px solid #dee2e6' }}>Parking</td>
              {businessesToCompare.map(business => (
                <td key={business.id} data-label={business.title} style={{ border: '1px solid #dee2e6' }}>
                  {business.facilities.parking ? (
                    <span className="text-success" style={{ color: '#28a745', fontWeight: 'bold' }}>✓</span>
                  ) : (
                    <span className="text-danger" style={{ color: '#dc3545', fontWeight: 'bold' }}>✗</span>
                  )}
                </td>
              ))}
            </tr>

            <tr style={{ backgroundColor: '#d1e7f9' }}>
              <td colSpan={businessesToCompare.length + 1} className="fw-bold" style={{ fontSize: '1.1rem', border: '1px solid #dee2e6' }}>
                Highlights
              </td>
            </tr>

            {[0, 1].map((badgeIndex) => (
              <tr key={badgeIndex} style={{ backgroundColor: badgeIndex % 2 === 0 ? '#e6f4fa' : '#fae6f4' }}>
                <td className="fw-semibold" style={{ border: '1px solid #dee2e6' }}>Badge {badgeIndex + 1}</td>
                {businessesToCompare.map(business => (
                  <td key={business.id} data-label={business.title} style={{ border: '1px solid #dee2e6' }}>
                    {business.badges[badgeIndex] ? (
                      <span className="badge bg-primary">{business.badges[badgeIndex]}</span>
                    ) : '-'}
                  </td>
                ))}
              </tr>
            ))}

            <tr>
              <td colSpan={businessesToCompare.length + 1} style={{ border: '1px solid #dee2e6' }}>
                <div className="d-flex justify-content-end">
                  <button
                    onClick={() => setIsComparing(false)}
                    className="btn btn-outline-secondary"
                  >
                    Back to List
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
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
                <div className="dashHeader p-xl-5 p-4 pb-xl-0 pb-0 py-lg-0 py-5">
                  <h2 className="fw-medium mb-0">Business Comparison</h2>
                </div>


                <div className="dashCaption p-xl-5 p-3 p-md-4">
                  <div className="row align-items-start g-4 mb-lg-5 mb-4">
                    <div className="col-xl-12 col-lg-12 col-md-12">
                      <div className="card rounded-3 shadow-sm">
                        <div className="card-header px-4 py-3 d-flex justify-content-between align-items-center">
                          <h4 className="m-0">Compare Businesses</h4>
                          {selectedForComparison.length > 0 && !isComparing && (
                            <button
                              onClick={startComparison}
                              className="btn btn-primary btn-sm"
                              disabled={selectedForComparison.length < 2}
                            >
                              Compare Selected ({selectedForComparison.length})
                            </button>
                          )}
                        </div>

                        {isComparing ? (
                          renderComparisonTable()
                        ) : (
                          <div className="card-body p-0">
                            <ul className="dashboardListgroup">
                              {businessList.map((item) => (
                                <li key={item.id}>
                                  <div className="mngListings">
                                    <div className="d-flex align-items-center justify-content-start gap-3 flex-wrap">
                                      <div className="mngListinfirst">
                                        <div className="d-flex align-items-center justify-content-start gap-3 flex-wrap">
                                          <div className="d-flex align-items-center gap-3">
                                            <div className="form-check">
                                              <input
                                                type="checkbox"
                                                checked={selectedForComparison.includes(item.id)}
                                                onChange={() => toggleComparisonSelection(item.id)}
                                                className="form-check-input"
                                                style={{
                                                  width: '1.2em',
                                                  height: '1.2em',
                                                  marginTop: 0,
                                                  cursor: 'pointer'
                                                }}
                                              />
                                            </div>

                                            <div className="mngListings-thumb">
                                              <figure className="m-0">
                                                <Image
                                                  src={item.image}
                                                  width={80}
                                                  height={80}
                                                  className="img-fluid rounded"
                                                  alt="Avatar"
                                                />
                                              </figure>
                                            </div>
                                          </div>

                                          <div className="mngListings-caps">
                                            {item.expired &&
                                              <div className="d-flex align-items-center justify-content-start mb-1">
                                                <span className="badge badge-xs bg-danger">Expired</span>
                                              </div>
                                            }
                                            <h5 className="mnglstTitle">{item.title}</h5>
                                            <span>{item.location}</span>
                                            <div className="d-flex align-items-center justify-content-start gap-2 mt-3">
                                              <div className="ratingView" data-rating="5.0">
                                                {Array.from({ length: Math.floor(item.rating) }).map((_, i) => (
                                                  <BsStarFill key={`full-${i}`} className='text-warning me-1' />
                                                ))}
                                                {item.rating % 1 >= 0.5 && (
                                                  <BsStarHalf className='text-warning me-1' />
                                                )}
                                                {Array.from({ length: 5 - Math.ceil(item.rating) }).map((_, i) => (
                                                  <BsStarFill key={`empty-${i}`} className='text-warning me-1 opacity-25' />
                                                ))}
                                              </div>
                                              <div className="text-md">{item.review}</div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                      <div className="mngListinlast">
                                        <div className="d-flex align-items-center justify-content-start gap-3">
                                          <Link href="#" className="btn btn-sm btn-light-success fw-medium rounded-pill">
                                            <BsCheck2Circle className="me-1" />Edit
                                          </Link>
                                          <Link href="#" className="btn btn-sm btn-light-danger fw-medium rounded-pill">
                                            <BsX className="me-1" />Delete
                                          </Link>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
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
      <BackToTop />
    </>
  )
}


// 'use client';

// import React, { useState, useEffect } from 'react';
// import Link from 'next/link';
// import Image from 'next/image';
// import AdminNavbar from '../components/navbar/admin-navbar';
// import BackToTop from '../components/back-to-top';
// import { BsCheck2Circle, BsStarFill, BsStarHalf, BsX, BsXLg, BsArrowLeft, BsArrowRight } from 'react-icons/bs';
// import { FaHeart } from 'react-icons/fa6';
// import AdminSidebar from '../components/admin/admin-sidebar';
// import endUserServices from '../services/endUser-services'

// interface BusinessAddress {
//   address: string;
//   city: string;
//   stateId: string;
//   countryId: string;
//   zipcode: string;
//   longitude: number;
//   latitude: number;
// }

// interface Business {
//   id: string;
//   name: string;
//   about: string;
//   businessTypeId: string;
//   businessAddress: BusinessAddress;
//   logoImageUrl: string;
//   featuresId: string[];
//   rating?: number; // Optional since API doesn't provide
//   review?: string; // Optional since API doesn't provide
// }

// export default function MyListings() {
//   const [businessList, setBusinessList] = useState<Business[]>([]);
//   const [comparisonData, setComparisonData] = useState<Business[]>([]);
//   const [selectedForComparison, setSelectedForComparison] = useState<string[]>([]);
//   const [isComparing, setIsComparing] = useState(false);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);

//   // Fetch business list on component mount
//   useEffect(() => {
//     const fetchBusinessList = async () => {
//       try {
//         setLoading(true);
//         const response = await endUserServices.getAllBusinessList();
//         setBusinessList(response.data);
//         setError(null);
//       } catch (err) {
//         setError('Failed to load business listings');
//         console.error('Error fetching business list:', err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchBusinessList();
//   }, []);

//   const toggleComparisonSelection = (id: string) => {
//     setSelectedForComparison(prev =>
//       prev.includes(id)
//         ? prev.filter(item => item !== id)
//         : [...prev, id]
//     );
//   };

//   const startComparison = async () => {
//     debugger
//     if (selectedForComparison.length < 2) return;
//     debugger
//     try {
//       setLoading(true);
//       debugger
//       const response = await endUserServices.compareBusiness(selectedForComparison);
//       setComparisonData(response.data);
//       setIsComparing(true);
//       setError(null);
//     } catch (err) {
//       setError('Failed to compare businesses');
//       console.error('Error comparing businesses:', err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const renderComparisonTable = () => {
//     if (!comparisonData.length) return <p>No comparison data available</p>;

//     return (
//       <div className="cartDetails">
//         <table className="table" style={{ border: '1px solid #dee2e6' }}>
//           <thead>
//             <tr>
//               <th scope="col" className="itemthumbnail" style={{ border: '1px solid #dee2e6' }}>Feature</th>
//               {comparisonData.map(business => (
//                 <th key={business.id} scope="col" className="text-center" style={{ border: '1px solid #dee2e6' }}>
//                   <div className="d-flex flex-column align-items-center">
//                     <div className="cartThumbnail mb-2">
//                       <img 
//                         src={business.logoImageUrl || '/img/default-business.jpg'} 
//                         alt={business.name}
//                         width={80}
//                         height={80}
//                         className="img-fluid rounded"
//                         onError={(e) => {
//                           (e.target as HTMLImageElement).src = '/img/default-business.jpg';
//                         }}
//                       />
//                     </div>
//                     <h6 className="fw-semibold mb-1">{business.name}</h6>
//                     <span className="text-muted text-sm">
//                       {business.businessTypeId || 'Business'}
//                     </span>
//                   </div>
//                 </th>
//               ))}
//             </tr>
//           </thead>

//           <tbody>
//             <tr>
//               <td className="fw-semibold" style={{ border: '1px solid #dee2e6' }}>About</td>
//               {comparisonData.map(business => (
//                 <td key={business.id} style={{ border: '1px solid #dee2e6' }}>
//                   {business.about || '-'}
//                 </td>
//               ))}
//             </tr>

//             <tr>
//               <td className="fw-semibold" style={{ border: '1px solid #dee2e6' }}>Address</td>
//               {comparisonData.map(business => (
//                 <td key={business.id} style={{ border: '1px solid #dee2e6' }}>
//                   {business.businessAddress
//                     ? `${business.businessAddress.address}, ${business.businessAddress.city}, ${business.businessAddress.stateId} ${business.businessAddress.zipcode}`
//                     : '-'}
//                 </td>
//               ))}
//             </tr>

//             <tr>
//               <td className="fw-semibold" style={{ border: '1px solid #dee2e6' }}>Features</td>
//               {comparisonData.map(business => (
//                 <td key={business.id} style={{ border: '1px solid #dee2e6' }}>
//                   {business.featuresId?.length || 0} features
//                 </td>
//               ))}
//             </tr>

//             <tr>
//               <td colSpan={comparisonData.length + 1} style={{ border: '1px solid #dee2e6' }}>
//                 <div className="d-flex justify-content-end">
//                   <button
//                     onClick={() => setIsComparing(false)}
//                     className="btn btn-outline-secondary"
//                   >
//                     Back to List
//                   </button>
//                 </div>
//               </td>
//             </tr>
//           </tbody>
//         </table>
//       </div>
//     );
//   };

//   if (loading) {
//     return (
//       <div className="d-flex justify-content-center align-items-center vh-100">
//         <div className="spinner-border text-primary" role="status">
//           <span className="visually-hidden">Loading...</span>
//         </div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="d-flex justify-content-center align-items-center vh-100">
//         <div className="alert alert-danger">{error}</div>
//       </div>
//     );
//   }

//   return (
//     <>
//       <AdminNavbar />

//       <section className="p-0">
//         <div className="container-fluid p-0">
//           <div className="row user-dashboard g-0">
//             <AdminSidebar />
//             <div className="col-xl-10 col-lg-9 col-md-12 pt-lg-0 pt-5">
//               <div className="user-dashboard-box bg-light">
//                 <div className="dashHeader p-xl-5 p-4 pb-xl-0 pb-0 py-lg-0 py-5">
//                   <h2 className="fw-medium mb-0">Business Comparison</h2>
//                 </div>

//                 <div className="dashCaption p-xl-5 p-3 p-md-4">
//                   <div className="row align-items-start g-4 mb-lg-5 mb-4">
//                     <div className="col-xl-12 col-lg-12 col-md-12">
//                       <div className="card rounded-3 shadow-sm">
//                         <div className="card-header px-4 py-3 d-flex justify-content-between align-items-center">
//                           <h4 className="m-0">Compare Businesses</h4>
//                           {selectedForComparison.length > 0 && !isComparing && (
//                             <button
//                               onClick={startComparison}
//                               className="btn btn-primary btn-sm"
//                               disabled={selectedForComparison.length < 2}
//                             >
//                               Compare Selected ({selectedForComparison.length})
//                             </button>
//                           )}
//                         </div>

//                         {isComparing ? (
//                           renderComparisonTable()
//                         ) : (
//                           <div className="card-body p-0">
//                             <ul className="dashboardListgroup">
//                               {businessList.map((item) => (
//                                 <li key={item.id}>
//                                   <div className="mngListings">
//                                     <div className="d-flex align-items-center justify-content-start gap-3 flex-wrap">
//                                       <div className="mngListinfirst">
//                                         <div className="d-flex align-items-center justify-content-start gap-3 flex-wrap">
//                                           <div className="d-flex align-items-center gap-3">
//                                             <div className="form-check">
//                                               <input
//                                                 type="checkbox"
//                                                 checked={selectedForComparison.includes(item.id)}
//                                                 onChange={() => toggleComparisonSelection(item.id)}
//                                                 className="form-check-input"
//                                                 style={{
//                                                   width: '1.2em',
//                                                   height: '1.2em',
//                                                   marginTop: 0,
//                                                   cursor: 'pointer'
//                                                 }}
//                                               />
//                                             </div>

//                                             <div className="mngListings-thumb">
//                                               <figure className="m-0">
//                                                 <img 
//                                                   src={item.logoImageUrl || '/img/default-business.jpg'} 
//                                                   alt={item.name}
//                                                   width={80}
//                                                   height={80}
//                                                   className="img-fluid rounded"
//                                                   onError={(e) => {
//                                                     (e.target as HTMLImageElement).src = '/img/default-business.jpg';
//                                                   }}
//                                                 />
//                                               </figure>
//                                             </div>
//                                           </div>

//                                           <div className="mngListings-caps">
//                                             <h5 className="mnglstTitle">{item.name}</h5>
//                                             {item.businessAddress && (
//                                               <span>
//                                                 {item.businessAddress.address}, {item.businessAddress.city}, {item.businessAddress.stateId}
//                                               </span>
//                                             )}
//                                           </div>
//                                         </div>
//                                       </div>
//                                     </div>
//                                   </div>
//                                 </li>
//                               ))}
//                             </ul>
//                           </div>
//                         )}
//                       </div>
//                     </div>
//                   </div>

//                   <div className="row align-items-start g-4">
//                     <div className="col-xl-12 col-lg-12 col-md-12">
//                       <p className="text-muted m-0">© {new Date().getFullYear()} Chugcart. Develop with <FaHeart className="ms-1 text-danger"></FaHeart> By <Link href="https://shreethemes.in/" target="_blank">Shreethemes</Link></p>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>
//       <BackToTop />
//     </>
//   )
// }