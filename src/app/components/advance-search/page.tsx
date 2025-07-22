'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import ThemNavbar from '../navbar/them-navbar';
import ListSidebarOne from '../advance-search-filter-list';
import FooterTop from '../footer-top';
import Footer from '../footer/footer';
import BackToTop from '../back-to-top';
import { listData } from '@/app/data/data';
import { useEffect } from 'react';

import {
  BsGeoAlt,
  BsList,
  BsPatchCheckFill,
  BsSearch,
  BsSuitHeart,
  BsTelephone,
  BsUiRadiosGrid,
} from 'react-icons/bs';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa6';
import Image from 'next/image';
import { IconType } from 'react-icons';
import NavbarLight from '../navbar/navbar-light';

interface ListData {
  id: number;
  image: string;
  user: string;
  status: string;
  featured: boolean;
  title: string;
  desc: string;
  call: string;
  loction: string;
  tag: string;
  tagIcon: IconType;
  tagIconStyle: string;
  review: string;
  rating: string;
  ratingRate: string;
  instantBooking: boolean;
}

export default function SortingListing() {
  debugger
  const [sortedData, setSortedData] = useState<ListData[]>(listData);
  const [searchQuery, setSearchQuery] = useState('');
  const [locationQuery, setLocationQuery] = useState('');

  const [filters, setFilters] = useState({
    rating: 'all',
    categories: [] as string[],
    amenities: [] as string[],
  });

  const handleSort = (criteria: string) => {
    let sorted = [...listData];

    switch (criteria) {
      case 'highestRated':
        sorted.sort((a, b) => parseFloat(b.ratingRate) - parseFloat(a.ratingRate));
        break;
      case 'mostReviewed':
        sorted.sort((a, b) => parseInt(b.review) - parseInt(a.review));
        break;
      case 'newest':
        sorted.sort((a, b) => b.id - a.id);
        break;
      case 'oldest':
        sorted.sort((a, b) => a.id - b.id);
        break;
      case 'featured':
        sorted = sorted.filter((item) => item.featured);
        break;
      case 'aToZ':
        sorted.sort((a, b) => a.title.localeCompare(b.title));
        break;
      default:
        sorted = [...listData];
        break;
    }

    setSortedData(sorted);
  };
  useEffect(() => {
    let filtered = [...listData];

    if (filters.rating !== 'all') {
      filtered = filtered.filter(item => parseFloat(item.ratingRate) >= parseFloat(filters.rating));
    }

    if (filters.categories.length > 0) {
      filtered = filtered.filter(item => filters.categories.includes(item.tag));
    }

    // if (filters.amenities.length > 0) {
    //   filtered = filtered.filter(item =>
    //     filters.amenities.every(am => item.amenities?.includes(am))
    //   );
    // }

    setSortedData(filtered);
  }, [filters]);

  const handleSearch = () => {
    const filtered = listData.filter((item) => {
      const matchTitle = item.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchLocation = item.loction.toLowerCase().includes(locationQuery.toLowerCase());
      return matchTitle && matchLocation;
    });
    setSortedData(filtered);
  };

  return (
    <>
      {/* <ThemNavbar /> */}
      <NavbarLight />

      <div
        className="image-cover hero-banner overflow-hidden py-5"
        style={{
          backgroundImage: `url('/img/drink-bottle-2.jpg')`,
          backgroundColor: '#ffe8ee',
        }}
      >
        <div className="container">
          <div className="row justify-content-start align-items-start">
            <div className="col-xl-8 col-lg-10 col-md-12 col-sm-12">
              <div className="position-relative text-start py-4 mt-lg-0 mt-5">
                <h2 className="text-white">Get Your Dream Places</h2>
                <div className="heroSearch rounded-search style-01 mt-4">
                  <div className="row gx-lg-2 gx-md-2 gx-3 gy-sm-2 gy-2">
                    <div className="col-xl-10 col-lg-9 col-md-12">
                      <div className="row gx-lg-2 gx-md-2 gx-3 gy-sm-2 gy-2">
                        <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12">
                          <div className="form-group">
                            <div className="mobSearch d-flex align-items-center justify-content-start">
                              <div className="flexStart ps-2">
                                <span className="fw-semibold text-dark">Find</span>
                              </div>
                              <input
                                type="text"
                                className="form-control fs-6 fw-medium border-0"
                                placeholder="What are you looking for?"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                              />
                            </div>
                          </div>
                        </div>
                        <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12 single-border">
                          <div className="form-group">
                            <div className="mobSearch d-flex align-items-center justify-content-start">
                              <div className="flexStart ps-2">
                                <span className="fw-semibold text-dark">Where</span>
                              </div>
                              <input
                                type="text"
                                className="form-control fs-6 fw-medium border-0"
                                placeholder="Location"
                                value={locationQuery}
                                onChange={(e) => setLocationQuery(e.target.value)}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-xl-2 col-lg-3 col-md-12 col-sm-12">
                      <div className="form-group">
                        <button
                          type="button"
                          className="btn btn-primary rounded-pill full-width fw-medium"
                          onClick={handleSearch}
                        >
                          <BsSearch className="me-2" />
                          Search
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section>
        <div className="container">
          <div className="row g-4">
            <div className="col-xl-4 col-lg-4 col-md-12 col-sm-12">
              <ListSidebarOne filters={filters} setFilters={setFilters} />
            </div>

            <div className="col-xl-8 col-lg-8 col-md-12 col-sm-12">

              <div className="row align-items-center justify-content-between mb-4">
                <div className="col-xl- 5 col-lg-5 col-md-5 col-sm-6 col-6">
                  <div className="viewOptions">
                    <ul className="nav nav-pills nav-fill gap-2 small d-inline-flex primary-soft rounded-2">
                      {/* <li className="nav-item" role="presentation">
                        <Link href="/list-layout-03" className="nav-link rounded-2"><BsList className="me-2" />List</Link>
                      </li>
                      <li className="nav-item" role="presentation">
                        <Link href="/grid-layout-03" className="nav-link rounded-2 active"><BsUiRadiosGrid className="me-2" />Grid</Link>
                      </li> */}
                    </ul>
                  </div>
                </div>

                <div className="col-xl- 5 col-lg-5 col-md-5 col-sm-6 col-6">
                  <div className="text-end">
                    <div className="dropdown d-inline-flex p-0">
                      <Link href="#" className="py-2 px-3 dropdown-toggle toogleDrops" id="shortfilter" data-bs-toggle="dropdown" aria-expanded="false">
                        Short Listings
                      </Link>
                      <div className="dropdown-menu border shadow-sm">
                        <ul className="card rounded-0 p-0">
                          <li><span className="dropdown-item" onClick={() => handleSort('default')}>Default Order</span></li>
                          <li><span className="dropdown-item" onClick={() => handleSort('highestRated')}>Highest Rated</span></li>
                          <li><span className="dropdown-item" onClick={() => handleSort('mostReviewed')}>Most Reviewed</span></li>
                          <li><span className="dropdown-item" onClick={() => handleSort('newest')}>Newest Listings</span></li>
                          <li><span className="dropdown-item" onClick={() => handleSort('oldest')}>Oldest Listings</span></li>
                          <li><span className="dropdown-item" onClick={() => handleSort('featured')}>Featured Listings</span></li>
                          <li><span className="dropdown-item" onClick={() => handleSort('aToZ')}>Short By A To Z</span></li>

                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="row align-items-center justify-content-center g-xl-4 g-3">
                {sortedData.slice(0, 8).map((item: ListData, index: number) => {
                  let Icon = item.tagIcon
                  return (
                    <div className="col-xl-6 col-lg-6 col-md-6 col-sm-12 col-12" key={index}>
                      <div className="listingitem-container">
                        <div className="singlelisting-item">
                          <div className="listing-top-item">
                            <Link href={`/business-listing-details-1`} className="topLink">
                              <div className="position-absolute start-0 top-0 ms-3 mt-3 z-2">
                                <div className="d-flex align-items-center justify-content-start gap-2">
                                  {item.status === 'open' ? (<span className="badge badge-xs text-uppercase listOpen">Open</span>) : (<span className="badge badge-xs text-uppercase listClose">Closed</span>)}

                                  {/* <span className="badge badge-xs badge-transparent">$$$</span> */}
                                </div>
                              </div>
                              <Image src={item.image} width={0} height={0} sizes='100vw' style={{ width: '100%', height: '100%' }} className="img-fluid" alt="Listing Image" />
                            </Link>
                            <div className="position-absolute end-0 bottom-0 me-3 mb-3 z-2">
                              <Link href={`/business-listing-details-1`} className="bookmarkList" data-bs-toggle="tooltip" data-bs-title="Save Listing"><BsSuitHeart className="m-0" /></Link>
                            </div>
                          </div>
                          <div className="listing-middle-item">
                            <div className="listing-avatar">
                              <Link href={`/business-listing-details-1`} className="avatarImg"><Image src={item.user} width={0} height={0} sizes='100vw' style={{ width: '100%', height: '100%' }} className="img-fluid circle" alt="Avatar" /></Link>
                            </div>
                            <div className="listing-details">
                              <h4 className="listingTitle"><Link href={`/business-listing-details-1`} className="titleLink">{item.title}<span className="verified"><BsPatchCheckFill className="bi bi-patch-check-fill m-0" /></span></Link></h4>
                              <p>{item.desc}</p>
                            </div>
                            <div className="listing-info-details">
                              <div className="d-flex align-items-center justify-content-start gap-4">
                                <div className="list-calls"><BsTelephone className="mb-0 me-2" />{item.call}</div>
                                <div className="list-distance"><BsGeoAlt className="mb-0 me-2" />{item.loction}</div>
                              </div>
                            </div>
                          </div>
                          <div className="listing-footer-item">
                            <div className="d-flex align-items-center justify-content-between gap-2">
                              <div className="catdWraps">
                                <div className="flex-start">
                                  <Link href={`/business-listing-details-1`} className="d-flex align-items-center justify-content-start gap-2">
                                    <span className={`catIcon ${item.tagIconStyle}`}><Icon className="" /></span>
                                    <span className="catTitle">{item.tag}</span>
                                  </Link>
                                </div>
                                <div className="flex-end"><span className="moreCatcounter">+2</span></div>
                              </div>
                              <div className="listing-rates">
                                <div className="d-flex align-items-center justify-content-start gap-1">
                                  <span className={`ratingAvarage ${item.rating}`}>{item.ratingRate}</span>
                                  <span className="overallrates">{item.review}</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>

              <div className="row align-items-center justify-content-center mt-5">
                <div className="col-xl-12 col-lg-12 col-md-12">
                  <nav aria-label="Page navigation example">
                    <ul className="pagination justify-content-center">
                      <li className="page-item">
                        <Link href="#" className="page-link"><FaArrowLeft /></Link>
                      </li>
                      <li className="page-item"><Link href="#" className="page-link">1</Link></li>
                      <li className="page-item active"><Link href="#" className="page-link">2</Link></li>
                      <li className="page-item"><Link href="#" className="page-link">3</Link></li>
                      <li className="page-item"><Link href="#" className="page-link">4</Link></li>
                      <li className="page-item"><Link href="#" className="page-link">5</Link></li>
                      <li className="page-item">
                        <Link href="#" className="page-link"><FaArrowRight className="" /></Link>
                      </li>
                    </ul>
                  </nav>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FooterTop />
      <Footer />
      <BackToTop />

    </>
  )
}