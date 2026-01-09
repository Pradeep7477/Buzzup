'use client'
import React, { useState, useEffect } from 'react'
import { usePathname, useRouter } from 'next/navigation'

import { BsPersonCircle, BsBasket2, BsSearch, BsGeoAlt, BsSpeedometer, BsPersonLinesFill, BsJournalCheck, BsUiRadiosGrid, BsBookmarkStar, BsChatDots, BsYelp, BsWallet, BsPatchPlus, BsBoxArrowInRight, BsPersonPlus, BsQuestionCircle, BsShieldCheck, BsPersonVcard, BsCalendar2Check, BsPersonCheck, BsBlockquoteLeft, BsEnvelopeCheck, BsCoin, BsPatchQuestion, BsHourglassTop, BsInfoCircle, BsXOctagon, BsGear, BsGeoAltFill, BsX, BsBoxArrowRight, BsSuitHeart, BsSuitHeartFill, } from "react-icons/bs";
import { FiX } from 'react-icons/fi';
import { BiGitCompare, BiSolidShoppingBagAlt } from 'react-icons/bi'
import Link from 'next/link';
import Image from 'next/image';
import { FaSortDown } from 'react-icons/fa6';
import SweetAlertService from '@/app/services/SweetAlertService';
import LocationSelector from '@/app/components/LocationSelector';
import { useLocation } from '@/app/components/hooks/useLocation'

export default function NavbarDark() {
    const [scroll, setScroll] = useState(false);
    const [current, setCurrent] = useState('');
    const [windowWidth, setWindowWidth] = useState(0);
    const [toggle, setIsToggle] = useState(false);
    const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);

    const router = useRouter();
    const [favourites, setFavourites] = useState<string[]>([]);
    const [userDetails, setUserDetails] = useState<any>(null);
    const [compareStores, setCompareStores] = useState<string[]>([]);

    useEffect(() => {
        // 🔹 initial load
        const syncFromStorage = () => {
            const storedDetails = localStorage.getItem("UserDetails");
            setUserDetails(storedDetails ? JSON.parse(storedDetails) : null);

            const storedCompare = localStorage.getItem("CompareStores");
            setCompareStores(storedCompare ? JSON.parse(storedCompare) : []);

            const storedFav = localStorage.getItem("Favourites");
            setFavourites(storedFav ? JSON.parse(storedFav) : []);
        };

        syncFromStorage();

        // 🔹 cross-tab updates
        const handleStorageChange = (e: StorageEvent) => {
            if (e.key === "CompareStores") {
                setCompareStores(e.newValue ? JSON.parse(e.newValue) : []);
            }
            if (e.key === "Favourites") {
                setFavourites(e.newValue ? JSON.parse(e.newValue) : []);
            }
            if (e.key === "UserDetails") {
                setUserDetails(e.newValue ? JSON.parse(e.newValue) : null);
            }
        };

        // 🔹 same-tab updates (LOGIN / FAV API)
        const handleFavUpdate = () => {
            syncFromStorage();
        };

        window.addEventListener("storage", handleStorageChange);
        window.addEventListener("favourites-updated", handleFavUpdate);
        window.addEventListener("user-updated", handleFavUpdate);

        return () => {
            window.removeEventListener("storage", handleStorageChange);
            window.removeEventListener("favourites-updated", handleFavUpdate);
            window.removeEventListener("user-updated", handleFavUpdate);
        };
    }, []);




    const handleLocationSelect = (location: any) => {
        console.log('Location selected:', location);
        updateLocation(location);
        setIsLocationModalOpen(false);
    };

    // Wishlist
    const handleWishlistClick = (e: React.MouseEvent) => {
        e.preventDefault();
        if (userDetails) {
            router.push("/my-wishlist");
        } else {
            router.push("/login");
        }
    };

    // Compare
    const handleCompareClick = (e: React.MouseEvent) => {
        e.preventDefault();
        if (!userDetails) {
            router.push("/login");
            return;
        }
        if (compareStores.length === 0) {
            SweetAlertService.info({ message: "Please add stores to compare first." });
            return;
        }
        router.push("/comparison-store");
    };

    const handleLogout = () => {
        localStorage.clear();

        setUserDetails(null);
        setFavourites([]);
        setCompareStores([]);

        router.push("/");
    };


    const locationPath = usePathname();
    const { lat, lng, city, loading, error, updateLocation } = useLocation();

    useEffect(() => {
        if (typeof window === "undefined") return;
        window.scrollTo(0, 0);
        setCurrent(locationPath);

        const handlerScroll = () => {
            setScroll(window.scrollY > 50);
        };

        if (typeof window !== "undefined") {
            setWindowWidth(window.innerWidth);
        }

        const handleResize = () => {
            setWindowWidth(window.innerWidth);
        };

        window.addEventListener("scroll", handlerScroll);
        window.addEventListener("resize", handleResize);

        return () => {
            window.removeEventListener("scroll", handlerScroll);
            window.removeEventListener("resize", handleResize);
        };
    }, [windowWidth]);

    const getLocationText = () => {
        if (loading) {
            return 'Detecting Location...';
        }
        if (error) {
            return 'Select Location';
        }
        return city || 'Select Location';
    };

    return (
        <>
            <div className={`header header-dark navdark ${scroll ? 'header-fixed' : ''} `} data-sticky-element="">
                <div className="container-fluid">
                    <nav id="navigation" className={windowWidth > 991 ? "navigation navigation-landscape" : "navigation navigation-portrait"}>
                        <div className="nav-header">
                            <Link className="nav-brand" href="/"><Image src='/img/buzzupp_logo.png' width={0} height={0} sizes='100vw' style={{ width: '166px', height: 'auto' }} className="logo" alt="" /></Link>
                            <div className="nav-toggle" onClick={() => setIsToggle(!toggle)}></div>
                            <div className="mobile_nav">
                                <ul>
                                    {userDetails ? (
                                        <>
                                            {/* Profile dropdown */}
                                            <li>
                                                <div className="btn-group account-drop">
                                                    <Link
                                                        href="#"
                                                        className="nav-link d-flex align-items-center"
                                                        data-bs-toggle="dropdown"
                                                        aria-haspopup="true"
                                                        aria-expanded="false"
                                                    >
                                                        <div
                                                            className="d-inline-flex align-items-center justify-content-center bg-white text-dark border rounded-circle"
                                                            style={{ width: "35px", height: "35px" }}
                                                        >
                                                            {userDetails?.profileImage && userDetails.profileImage.trim() !== "" ? (
                                                                <img
                                                                    src={userDetails.profileImage}
                                                                    className="logo rounded-circle"
                                                                    alt="Profile"
                                                                    style={{ width: "35px", height: "35px", objectFit: "cover" }}
                                                                />
                                                            ) : (
                                                                <span className="fw-bold" style={{ fontSize: "14px" }}>
                                                                    {`${userDetails?.firstName?.charAt(0) || ""}${userDetails?.lastName?.charAt(0) || ""}`.toUpperCase() || "U"}
                                                                </span>
                                                            )}
                                                        </div>
                                                        <div className="d-flex flex-column ms-2">
                                                            <span className="fw-medium text-light flex items-center">
                                                                {userDetails?.firstName}
                                                                <FaSortDown className="ml-1 align-baseline" />
                                                            </span>
                                                        </div>
                                                    </Link>

                                                    <div className="dropdown-menu pull-right animated flipInX">
                                                        <div className="drp_menu_headr bg-primary">
                                                            <h4>Hi, {userDetails?.firstName}</h4>
                                                        </div>
                                                        <ul>
                                                            <li>
                                                                <button
                                                                    onClick={handleLogout}
                                                                    className="bg-transparent border-0 d-flex align-items-center px-3 py-3"
                                                                >
                                                                    <BsBoxArrowRight className="me-2 fs-5" /> Logout
                                                                </button>
                                                            </li>
                                                        </ul>
                                                    </div>
                                                </div>
                                            </li>
                                        </>
                                    ) : (
                                        <li>
                                            <Link href="/login" className="d-flex align-items-center">
                                                <BsPersonCircle className="fs-6 me-1" />
                                                <span className="navCl"> SignIn</span>
                                            </Link>
                                        </li>
                                    )}

                                    <li>
                                        <a href="#" className="cart-content" onClick={handleWishlistClick}>
                                            {favourites.length > 0 ? (
                                                <BsSuitHeartFill className="text-danger" />
                                            ) : (
                                                <BsSuitHeart />
                                            )}
                                            {favourites.length > 0 && (
                                                <span className="head-cart-counter">{favourites.length}</span>
                                            )}
                                        </a>
                                    </li>

                                    <li>
                                        <a href="#" className="cart-content" onClick={handleCompareClick}>
                                            {compareStores.length > 0 ? (
                                                <BiGitCompare className="text-primary" />
                                            ) : (
                                                <BiGitCompare />
                                            )}
                                            {compareStores.length > 0 && (
                                                <span className="head-cart-counter">{compareStores.length}</span>
                                            )}
                                        </a>
                                    </li>

                                </ul>
                            </div>
                        </div>
                        <div className={`nav-menus-wrapper  ${toggle ? 'nav-menus-wrapper-open' : ''}`} style={{ transitionProperty: toggle ? 'none' : 'left' }}>
                            <div className='mobLogos'>
                                <Image src='/img/buzzupp_logo_with_black_text.png' width={0} height={0} sizes='100vw' style={{ width: '140px', height: 'auto' }} className='img-fluid lightLogo' alt='Logo' />
                            </div>
                            <span className='nav-menus-wrapper-close-button' onClick={() => setIsToggle(!toggle)}>✕</span>
                            <ul className="nav-menu nav-center">
                                {/* <li className="active"><Link href="#">Home<span className="submenu-indicator"><span className="submenu-indicator-chevron"></span></span></Link> */}
                                <li className={`${current === '/' ? 'active' : ''}`}><Link href="/">Home</Link>

                                </li>
                                <li className={`${current === '/about-us' ? 'active' : ''}`}><Link href="/about-us" className='d-flex'>About Us</Link></li>
                                <li className={`${current === '/blog' ? 'active' : ''}`}><Link href="/blog" className='d-flex'>Blogs</Link></li>
                                <li className={`${current === '/new-business-register' ? 'active' : ''}`}><Link href="/new-business-register" className='d-flex'>Add Business</Link></li>
                                <li><Link href="#" className="mob-addlisting light" ><BsGeoAltFill className="me-1" />{city}</Link></li>
                                <li className={`${current === '/contact-us' ? 'active' : ''}`}><Link href="/contact-us" className='d-flex'>Contact Us</Link></li>
                            </ul>

                            <ul className="nav-menu nav-menu-social align-to-right">
                                {userDetails ? (
                                    <>
                                        {/* Profile dropdown */}
                                        <li>
                                            <div className="btn-group account-drop">
                                                <Link
                                                    href="#"
                                                    className="nav-link d-flex align-items-center"
                                                    data-bs-toggle="dropdown"
                                                    aria-haspopup="true"
                                                    aria-expanded="false"
                                                >
                                                    <div
                                                        className="d-inline-flex align-items-center justify-content-center bg-white text-dark border rounded-circle"
                                                        style={{ width: "35px", height: "35px" }}
                                                    >
                                                        {userDetails?.profileImage && userDetails.profileImage.trim() !== "" ? (
                                                            <img
                                                                src={userDetails.profileImage}
                                                                className="logo rounded-circle"
                                                                alt="Profile"
                                                                style={{ width: "35px", height: "35px", objectFit: "cover" }}
                                                            />
                                                        ) : (
                                                            <span className="fw-bold" style={{ fontSize: "14px" }}>
                                                                {`${userDetails?.firstName?.charAt(0) || ""}${userDetails?.lastName?.charAt(0) || ""}`.toUpperCase() || "U"}
                                                            </span>
                                                        )}
                                                    </div>
                                                    <div className="d-flex flex-column ms-2">
                                                        <span className="fw-medium text-light flex items-center">
                                                            {userDetails?.firstName}
                                                            <FaSortDown className="ml-1 align-baseline" />
                                                        </span>
                                                    </div>
                                                </Link>

                                                <div className="dropdown-menu pull-right animated flipInX">
                                                    <div className="drp_menu_headr bg-primary">
                                                        <h4>Hi, {userDetails?.firstName}</h4>
                                                    </div>
                                                    <ul>
                                                        <li>
                                                            <button
                                                                onClick={handleLogout}
                                                                className="bg-transparent border-0 d-flex align-items-center px-3 py-3"
                                                            >
                                                                <BsBoxArrowRight className="me-2 fs-5" /> Logout
                                                            </button>
                                                        </li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </li>
                                    </>
                                ) : (
                                    <li>
                                        <Link href="/login" className="d-flex align-items-center">
                                            <BsPersonCircle className="fs-6 me-1" />
                                            <span className="navCl"> SignIn</span>
                                        </Link>
                                    </li>
                                )}

                                <li>
                                    <a href="#" className="cart-content" onClick={handleWishlistClick}>
                                        {favourites.length > 0 ? (
                                            <BsSuitHeartFill className="text-danger" />
                                        ) : (
                                            <BsSuitHeart />
                                        )}
                                        {favourites.length > 0 && (
                                            <span className="head-cart-counter">{favourites.length}</span>
                                        )}
                                    </a>
                                </li>

                                <li>
                                    <a href="#" className="cart-content" onClick={handleCompareClick}>
                                        {compareStores.length > 0 ? (
                                            <BiGitCompare className="text-primary" />
                                        ) : (
                                            <BiGitCompare />
                                        )}
                                        {compareStores.length > 0 && (
                                            <span className="head-cart-counter">{compareStores.length}</span>
                                        )}
                                    </a>
                                </li>

                                {/* <li className="list-buttons light">
                                    <Link href={""}>
                                        <BsGeoAlt className="fs-6 me-1" />
                                        {city}
                                    </Link>
                                </li> */}
                                <li className="list-buttons light">
                                    <div className="flexlastButton">
                                        <button
                                            type="button"
                                            className="btn px-4 btn-primary text-white fw-medium"
                                            onClick={() => setIsLocationModalOpen(true)}
                                        >
                                            <BsGeoAlt className="me-2" />
                                            {loading ? 'Loading...' : city || 'Select Location'}
                                        </button>
                                    </div>
                                </li>
                            </ul>

                        </div>
                    </nav>
                </div >
            </div >
            <div className="clearfix"></div>

            <div className="modal fade" id="login" tabIndex={-1} role="dialog" aria-labelledby="loginmodal" aria-hidden="true">
                <div className="modal-dialog" id="loginmodal">
                    <div className="modal-content">
                        <div className="modal-header justify-content-end border-0 pb-0">
                            <Link href="#" className="square--30 circle bg-light-danger text-danger" data-bs-dismiss="modal" aria-label="Close"><FiX className="" /></Link>
                        </div>

                        <div className="modal-body px-4">
                            <div className="text-center mb-2">
                                <h2>Welcome Back</h2>
                                <p className="fs-6">Login to manage your account.</p>
                            </div>

                            <form className="needs-validation px-lg-2" noValidate>
                                <div className="form-group form-border mb-4">
                                    <label className="form-label" htmlFor="email01">Your email</label>
                                    <input type="email" className="form-control" id="email01" placeholder="email@site.com" required />
                                    <span className="invalid-feedback">Please enter a valid email address.</span>
                                </div>

                                <div className="mb-4">
                                    <div className="d-flex justify-content-between align-items-center">
                                        <label className="form-label" htmlFor="pass01">Password</label>
                                        <a className="link fw-medium text-primary" href="/forgot-password">Forgot Password?</a>
                                    </div>

                                    <div className="form-group form-border input-group-merge">
                                        <input type="password" className="form-control" id="pass01" placeholder="8+ characters required" required />
                                    </div>

                                    <span className="invalid-feedback">Please enter a valid password.</span>
                                </div>

                                <div className="d-grid mb-3">
                                    <button type="submit" className="btn btn-primary fw-medium">Log in</button>
                                </div>

                                <div className="text-center">
                                    <p>Don't have an account yet? <a className="link fw-medium text-primary" href="/register">Sign up here</a></p>
                                </div>
                            </form>
                        </div>

                    </div>
                </div>
            </div>

            <div className="clearfix"></div>

            {/* Location Selector Modal */}
            <LocationSelector
                isOpen={isLocationModalOpen}
                onClose={() => setIsLocationModalOpen(false)}
                currentCity={city}
                onLocationSelect={handleLocationSelect}
            />


            <div className="modal fade" id="login" tabIndex={-1} role="dialog" aria-labelledby="loginmodal" aria-hidden="true">
                <div className="modal-dialog" id="loginmodal">
                    <div className="modal-content">
                        <div className="modal-header justify-content-end border-0 pb-0">
                            <Link href="#" className="square--30 circle bg-light-danger text-danger" data-bs-dismiss="modal" aria-label="Close"><FiX className="" /></Link>
                        </div>

                        <div className="modal-body px-4">
                            <div className="text-center mb-2">
                                <h2>Welcome Back</h2>
                                <p className="fs-6">Login to manage your account.</p>
                            </div>

                            <form className="needs-validation px-lg-2" noValidate>
                                <div className="form-group form-border mb-4">
                                    <label className="form-label" htmlFor="email01">Your email</label>
                                    <input type="email" className="form-control" id="email01" placeholder="email@site.com" required />
                                    <span className="invalid-feedback">Please enter a valid email address.</span>
                                </div>

                                <div className="mb-4">
                                    <div className="d-flex justify-content-between align-items-center">
                                        <label className="form-label" htmlFor="pass01">Password</label>
                                        <a className="link fw-medium text-primary" href="/forgot-password">Forgot Password?</a>
                                    </div>

                                    <div className="form-group form-border input-group-merge">
                                        <input type="password" className="form-control" id="pass01" placeholder="8+ characters required" required />
                                    </div>

                                    <span className="invalid-feedback">Please enter a valid password.</span>
                                </div>

                                <div className="d-grid mb-3">
                                    <button type="submit" className="btn btn-primary fw-medium">Log in</button>
                                </div>

                                <div className="text-center">
                                    <p>Don't have an account yet? <a className="link fw-medium text-primary" href="/register">Sign up here</a></p>
                                </div>
                            </form>
                        </div>

                    </div>
                </div>
            </div>


        </>
    )
}
