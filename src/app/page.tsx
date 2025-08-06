'use client';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';

import NavbarLight from './components/navbar/navbar-light';
import Couponsoffers from './components/coupons-offers';
import UpcomingEvents from './components/upcoming-events';
import TrendingStoreList from './components/trending-store';
import ClientOne from './components/client-one';
import BlogOne from './components/blog-one';
import FooterTop from './components/footer-top';
import Footer from './components/footer/footer';
import BackToTop from './components/back-to-top';
import AgeModal from './components/AgeModal';
import endUserServices from './services/endUser-services';


import { BsMouse, BsSearch } from 'react-icons/bs';
import BrandImage from './components/brand-image';
export default function HomePage() {

    const [trendingStores, setTrendingStores] = useState<any[]>([]);
    const [trendingCoupons, setTrendingCoupons] = useState<any[]>([]);
    const [trendingEvents, setTrendingEvents] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                if (!navigator.geolocation) throw new Error("Geolocation not supported");

                navigator.geolocation.getCurrentPosition(
                    async (position) => {
                        const { latitude, longitude } = position.coords;
                        debugger
                        try {
                            const [storesAndCouponsResponse, eventsResponse] = await Promise.allSettled([
                                endUserServices.getTrendingHomeDataList(latitude.toString(), longitude.toString()),
                                endUserServices.getTrendingHomeEventDataList(latitude.toString(), longitude.toString())
                            ]);
                            debugger
                            if (storesAndCouponsResponse.status === 'fulfilled') {
                                const res = storesAndCouponsResponse.value;
                                setTrendingStores(res?.trandingBusiness || []);
                                setTrendingCoupons(res?.coupons || []);
                            } else {
                                console.error("Stores/Coupons API Error:", storesAndCouponsResponse.reason);
                            }
                            if (eventsResponse.status === 'fulfilled') {
                                setTrendingEvents(eventsResponse.value || []);
                            } else {
                                console.error("Events API Error:", eventsResponse.reason);
                            }
                        } catch (apiError) {
                            console.error("API Processing Error:", apiError);
                            setError("Failed to process API data");
                        } finally {
                            setLoading(false);
                        }
                    },
                    (geoError) => {
                        console.error("Geolocation Error:", geoError);
                        setError("Location access denied");
                        setLoading(false);
                    }
                );
            } catch (err) {
                console.error("Initialization Error:", err);
                setError("Geolocation error");
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const baseText = "What are you looking for? ";
    const placeholderOptions = ["Pub", "Club", "Bar", "Whisky", "Vodka", "Rum", "Liquor", "Event", "Coupon"];
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % placeholderOptions.length);
        }, 2000); // Change every 2 seconds

        return () => clearInterval(interval); // Cleanup on unmount
    }, []);


    const handleSearch = (params: { keyword: string; location: string; category: string }) => {
        console.log('Search triggered with:', params);
    };

    return (
        <>
            < AgeModal />
            <NavbarLight />
            <div
                className="image-cover hero-header full-height position-relative"
            >
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        zIndex: 0,
                    }}
                >
                    <source src="https://bsinxtgenstorage.blob.core.windows.net/publicassests/testing/Web%20video%20chugcart.mp4" />
                </video>
                <div className="container">
                    <div className="row justify-content-center align-items-center mb-5 pt-lg-0 pt-5"  >
                        <div className="col-xl-10 col-lg-11 col-md-12 col-sm-12">
                            <div className="position-relative text-center ">
                                <h1 className="text-white" >Explore Booze, Bars & Beyond.</h1>
                                <p className="fs-5 fw-light text-white">
                                    ChugCart helps you find nearby liquor stores, events, tastings & more – all in one tap.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="row align-items-start justify-content-center mb-lg-5 mb-4">
                        <div className="col-xl-8 col-lg-10 col-md-12 col-sm-12">
                            <div className="heroSearch rounded-search style-01">
                                <div className="row gx-lg-2 gx-md-2 gx-3 gy-sm-2 gy-2">
                                    <div className="col-xl-10 col-lg-9 col-md-8 col-sm-12">
                                        <div className="form-group position-relative">
                                            <input
                                                type="text"
                                                className="form-control fs-6 fw-medium border-0"
                                                placeholder={`${baseText} ${placeholderOptions[currentIndex]}`} style={{
                                                    animation: 'scrollUp 2s ease-in-out',
                                                }}
                                            />
                                            <div className="position-absolute top-50 end-0 translate-middle-y d-md-block d-none">
                                                <span className="badge badge-xs badge-primary rounded-pill">22k listing found</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-xl-2 col-lg-3 col-md-4 col-sm-12">
                                        <div className="form-group">
                                            <button type="button" className="btn btn-primary full-width fw-medium rounded-pill">
                                                <BsSearch className="me-2" />Search
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="mousedrop z-1">
                    <Link href="#mains" className="mousewheel center">
                        <BsMouse className="" />
                    </Link>
                </div>
                <div className="mousedrop z-1">
                    <Link href="#mains" className="mousewheel center">
                        <BsMouse className="" />
                    </Link>
                </div>


            </div>
            {/* <div
                className="image-cover hero-header full-height position-relative"
                style={{ backgroundImage: `url('/img/liquor_store.jpg')` }}
                data-overlay="6"
            >
                <div className="container">
                    <div className="row justify-content-center align-items-center mb-5 pt-lg-0 pt-5">
                        <div className="col-xl-10 col-lg-11 col-md-12 col-sm-12">
                            <div className="position-relative text-center">
                                <h1>Explore Booze, Bars & Beyond.</h1>
                                <p className="fs-5 fw-light">
                                    ChugCart helps you find nearby liquor stores, events, tastings & more – all in one tap.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="row align-items-start justify-content-center mb-lg-5 mb-4">
                        <div className="col-xl-8 col-lg-10 col-md-12 col-sm-12">
                            <div className="heroSearch rounded-search style-01">
                                <div className="row gx-lg-2 gx-md-2 gx-3 gy-sm-2 gy-2">
                                    <div className="col-xl-10 col-lg-9 col-md-8 col-sm-12">
                                        <div className="form-group position-relative">
                                            <input
                                                type="text"
                                                className="form-control fs-6 fw-medium border-0"
                                                placeholder={`${baseText} ${placeholderOptions[currentIndex]}`}
                                            />
                                            <div className="position-absolute top-50 end-0 translate-middle-y d-md-block d-none">
                                                <span className="badge badge-xs badge-primary rounded-pill">22k listing found</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-xl-2 col-lg-3 col-md-4 col-sm-12">
                                        <div className="form-group">
                                            <button type="button" className="btn btn-primary full-width fw-medium rounded-pill">
                                                <BsSearch className="me-2" />Search
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="mousedrop z-1">
                    <Link href="#mains" className="mousewheel center">
                        <BsMouse className="" />
                    </Link>
                </div>
            </div> */}

            <section className="py-5 pb-0">
                <div className="container">
                    <BrandImage />
                </div>
            </section>

            <section>
                <div className="container">
                    <div className="row align-items-center justify-content-center">
                        <div className="col-xl-7 col-lg-8 col-md-11 col-sm-12">
                            <div className="secHeading-wrap text-center">
                                <h3 className="sectionHeading">
                                    Trending Now: Bars, Booze &<span className="text-primary"> Best Store</span>
                                </h3>
                                <p>Explore the pulse of the party — top-rated bars, bold booze, and must-visit stores.</p>
                            </div>
                        </div>
                    </div>
                    <TrendingStoreList stores={trendingStores} />
                    <div className="row align-items-center justify-content-center mt-5">
                        <div className="col-xl-12 col-lg-12 col-md-12 col-12">
                            <div className="text-center">
                                <Link href="/components/advance-search" className="topLink">
                                    <button
                                        type="button"
                                        className="btn btn-light-primary fw-medium rounded-pill px-md-5" >

                                        Explore More listings
                                    </button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className="bg-light">
                <div className="container">
                    <div className="row align-items-center justify-content-center">
                        <div className="col-xl-7 col-lg-8 col-md-11 col-sm-12">
                            <div className="secHeading-wrap text-center">
                                <h3 className="sectionHeading">
                                    Explore Upcoming <span className="text-primary">Events</span>
                                </h3>
                                <p>Browse our upcoming events and join soon.</p>
                            </div>
                        </div>
                    </div>
                    <UpcomingEvents events={trendingEvents} />
                </div>
            </section>

            <section className="pb-0">
                <div className="container">
                    <div className="row align-items-center justify-content-center">
                        <div className="col-xl-7 col-lg-8 col-md-11 col-sm-12">
                            <div className="secHeading-wrap text-center">
                                <h3 className="sectionHeading">
                                    Top Coupons &<span className="text-primary"> Trending Offers</span>
                                </h3>
                                <p>Discover premium coupons with full details to maximize your savings.</p>
                            </div>
                        </div>
                    </div>
                    <Couponsoffers coupons={trendingCoupons} />
                </div>
            </section>



            <section className="bg-light">
                <div className="container">
                    <div className="row align-items-center justify-content-center">
                        <div className="col-xl-7 col-lg-8 col-md-11 col-sm-12">
                            <div className="secHeading-wrap text-center">
                                <h3 className="sectionHeading">
                                    Our Great <span className="text-primary">Reviews</span>
                                </h3>
                                <p>Our clients love our services and give great & positive reviews</p>
                            </div>
                        </div>
                    </div>
                    <ClientOne />
                </div>
            </section>

            <section>
                <div className="container">
                    <div className="row align-items-center justify-content-center">
                        <div className="col-xl-7 col-lg-8 col-md-11 col-sm-12">
                            <div className="secHeading-wrap text-center">
                                <h3 className="sectionHeading">
                                    Latest Updates <span className="text-primary">News</span>
                                </h3>
                                <p>Join Chugcart and get latest & trending updates about listing</p>
                            </div>
                        </div>
                    </div>
                    <BlogOne />
                </div>
            </section>

            <FooterTop />
            <Footer />
            <BackToTop />
        </>
    );
}

