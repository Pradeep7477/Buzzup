'use client';
import React, { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation'; // For app directory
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


import { BsGeoAlt, BsMouse, BsPatchCheckFill, BsSearch, BsStarFill, BsSuitHeart, BsTelephone } from 'react-icons/bs';
import BrandImage from './components/brand-image';
import { MapProvider } from '@/google-maps/map-provider';
import { MapComponent } from '@/google-maps/component/map';
import { FaUtensils } from 'react-icons/fa6';
import Image from 'next/image';
import AboutOne from './components/about-one';
import HowItsWork from './components/how-its-work';
import WorkingProcessTwo from './components/working-process-two';
interface MarkerType {
    id: string;
    position: {
        lat: number;
        lng: number;
    };
    title: string;
    address: string;
    phone: string;
    image: string | null;
    category: string;
    reviewsCount: number;
}
export default function HomePage() {
    const router = useRouter();
    const [trendingStores, setTrendingStores] = useState<any[]>([]);
    const [trendingCoupons, setTrendingCoupons] = useState<any[]>([]);
    const [trendingEvents, setTrendingEvents] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [markers, setMarkers] = useState<MarkerType[]>([]);


    // if (!localStorage.getItem("sessionId")) {
    //     const UUID = localStorage.setItem("sessionId", crypto.randomUUID());
    //     console.log('UUID', UUID)
    // }


    useEffect(() => {
        const fetchData = async () => {
            try {
                if (!navigator.geolocation) throw new Error("Geolocation not supported");

                navigator.geolocation.getCurrentPosition(
                    async (position) => {
                        const { latitude, longitude } = position.coords;

                        localStorage.setItem("Currentlatitude", latitude.toString());
                        localStorage.setItem("Currentlongitude", longitude.toString());

                        try {
                            const [storesAndCouponsResponse, eventsResponse] = await Promise.allSettled([
                                endUserServices.getTrendingHomeDataList(latitude.toString(), longitude.toString()),
                                endUserServices.getTrendingHomeEventDataList(latitude.toString(), longitude.toString())
                            ]);

                            if (storesAndCouponsResponse.status === 'fulfilled') {
                                const res = storesAndCouponsResponse.value;
                                setTrendingStores(res?.trandingBusiness || []);
                                setTrendingCoupons(res?.coupons || []);
                                const stores = res?.trandingBusiness || [];

                                // Convert stores -> MarkerType[]
                                const mappedMarkers: MarkerType[] = stores.map((store: any) => ({
                                    id: store.id?.toString() || "",
                                    position: {
                                        lat: parseFloat(store.businessAddress.latitude),
                                        lng: parseFloat(store.businessAddress.longitude),
                                    },
                                    title: store.businessName || "Unknown",
                                    address: store.businessAddress.city || "",
                                    phone: store.primaryContactNumber || "",
                                    image: store.backgroundImage || null,
                                    category: store.category || "",
                                    reviewsCount: store.totalNoOfRatting || 0,
                                }));
                                setMarkers(mappedMarkers);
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


    const baseText = "Find nearby Liquor Stores, Bar, Pubs, Clubs, or DJ Parties";
    const placeholderOptions = ["Liquor", "Bar", "Pubs", "Clubs", "DJ Parties"];

    const [currentIndex, setCurrentIndex] = useState(0);
    const [currentText, setCurrentText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);
    const [typingSpeed, setTypingSpeed] = useState(150);
    const timerRef = useRef<NodeJS.Timeout | null>(null);

    useEffect(() => {
        const currentOption = placeholderOptions[currentIndex];

        const handleTyping = () => {
            if (!isDeleting && currentText !== currentOption) {
                timerRef.current = setTimeout(() => {
                    setCurrentText(currentOption.substring(0, currentText.length + 1));
                }, typingSpeed);
            } else if (isDeleting && currentText !== '') {
                timerRef.current = setTimeout(() => {
                    setCurrentText(currentText.substring(0, currentText.length - 1));
                }, typingSpeed / 2);
            } else if (currentText === currentOption) {
                timerRef.current = setTimeout(() => {
                    setIsDeleting(true);
                    setTypingSpeed(75);
                }, 1000);
            } else if (isDeleting && currentText === '') {
                timerRef.current = setTimeout(() => {
                    setIsDeleting(false);
                    setCurrentIndex((prev) => (prev + 1) % placeholderOptions.length);
                    setTypingSpeed(150);
                }, 300);
            }
        };

        handleTyping();

        return () => {
            if (timerRef.current) {
                clearTimeout(timerRef.current);
            }
        };
    }, [currentText, isDeleting, currentIndex, typingSpeed]);

    const handleSearch = (params: { keyword: string; location: string; category: string }) => {
        console.log('Search triggered with:', params);
    };

    const onLocationSelect = (event: any) => {
        console.log(event)
    }


    const [query, setQuery] = useState("");
    // Default suggestions when input is empty
    // const [activeCategory, setActiveCategory] = useState<keyof typeof relatedSuggestions | "">("");


    const defaultSuggestions = ["Bar", "Pub", "Liquor Store"] as const;;

    // This defines related suggestions with fixed keys
    const relatedSuggestions = {
        Bar: ["Cocktail Bar", "Sports Bar", "Happy Hour", "Barbecue Night"],
        Pub: ["Pub Crawl", "Live Music Pub", "Craft Beer Pub", "Local Pub"],
        "Liquor Store": ["Wine Shop", "Spirits", "Whiskey Store", "Craft Distillery"],
    } as const; // as const to make keys readonly and types literal
    type Category = keyof typeof relatedSuggestions; // 'Bar' | 'Pub' | 'Liquor Store'

    const [activeCategory, setActiveCategory] = useState<Category | "">("");

    const allSuggestions = ["Bar", "Club", "DJ Night", "Pub", "Lounge", "Brewery", "Liquor Store", "Wine Tasting"];

    // Filter suggestions based on query, but if empty, use default suggestions
    // Decide what suggestions to show
    const filteredSuggestions = query
        ? allSuggestions.filter(item =>
            item.toLowerCase().includes(query.toLowerCase())
        )
        : activeCategory && relatedSuggestions[activeCategory]
            ? relatedSuggestions[activeCategory]
            : defaultSuggestions;
    const handleSuggestionSearch = () => {
        router.push(`/components/advance-search?q=${encodeURIComponent(query)}`);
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
                                <h1 className="text-white" >Explore Bars, Booze, & Buzz Near You</h1>
                                <p className="fs-5 fw-light text-white">
                                    BuzzUpp helps you discover nearby bars, pubs, wine shops, cocktail lounges, and party events.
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
                                                placeholder={`${baseText}`}
                                                aria-label="Search for venues and drinks"
                                                value={query}
                                                onChange={(e) => {
                                                    setQuery(e.target.value);
                                                    setActiveCategory("");
                                                }}
                                            />

                                            <div className="suggestions position-absolute mt-1 w-100">
                                                {/* {filteredSuggestions.length > 0 ? ( */}
                                                <div className="d-flex flex-wrap p-2">
                                                    {filteredSuggestions.map((item, index) => (

                                                        <div key={index} className="singleItem">
                                                            <button
                                                                className="badge badge-transparent rounded-pill  btn-outline-secondary d-flex text-center m-2"
                                                                onClick={() => {
                                                                    setQuery(item);
                                                                    setActiveCategory("");
                                                                }}
                                                            >

                                                                <span className="me-2">

                                                                    {item}
                                                                </span>
                                                            </button>
                                                        </div>
                                                    ))}


                                                </div>

                                            </div>

                                        </div>
                                    </div>
                                    <div className="col-xl-2 col-lg-3 col-md-4 col-sm-12">
                                        <div className="form-group">
                                            <button type="button" className="btn btn-primary full-width fw-medium rounded-pill" onClick={handleSuggestionSearch}>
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



            </div>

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
                                    Featured Bars & Pubs <span className="text-primary">for You</span>
                                </h3>
                                <p>Find trending bars and cocktail spots around you.</p>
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

                                        Explore More Stores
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
                                    Upcoming Nightlife <span className="text-primary">Events</span>
                                </h3>
                                <p>Never miss DJ nights, live music gigs, and party events happening near you.</p>
                            </div>
                        </div>
                    </div>
                    <UpcomingEvents events={trendingEvents} />
                    <div className="row align-items-center justify-content-center mt-5">
                        <div className="col-xl-12 col-lg-12 col-md-12 col-12">
                            <div className="text-center">
                                <Link href="/explore-more-events" className="topLink">
                                    <button
                                        type="button"
                                        className="btn btn-light-primary fw-medium rounded-pill px-md-5" >

                                        Explore More Events
                                    </button>
                                </Link>
                            </div>
                        </div>
                    </div>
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

            <section>
                <AboutOne />
            </section>

            <section className="light-top-gredient">
                <div className="container">
                    <div className="row align-items-center justify-content-center">
                        <div className="col-xl-7 col-lg-8 col-md-11 col-sm-12">
                            <div className="secHeading-wrap text-center">
                                <h3 className="sectionHeading">
                                    How BuzzUpp <span className="text-primary">Works?</span>
                                </h3>
                                <p className="text-muted">
                                    Find verified nightlife spots, explore offers, and book your perfect buzz in just 3 steps.
                                </p>
                            </div>
                        </div>
                    </div>
                    <HowItsWork />
                </div>
            </section>

            <WorkingProcessTwo />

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
                                <p className="text-muted fs-5">
                                    Join <span className="fw-semibold text-primary">BuzzUpp</span> and
                                    get trending updates on <strong>Liquor</strong>, <strong>Clubs</strong>,
                                    and <strong>Events</strong> in your city.
                                </p>
                            </div>
                        </div>
                    </div>
                    <BlogOne />
                </div>
            </section>
            {markers.length > 0 && (
                <MapComponent markers={markers} onLocationSelect={onLocationSelect} />
            )}


            <FooterTop />
            <Footer />
            <BackToTop />
        </>
    );
}

