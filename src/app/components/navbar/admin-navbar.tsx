'use client'
import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation';

import { BsPersonCircle, BsBasket2, BsSearch, BsGeoAlt, BsSpeedometer, BsPersonLinesFill, BsJournalCheck, BsUiRadiosGrid, BsBookmarkStar, BsChatDots, BsYelp, BsWallet, BsPatchPlus, BsBoxArrowInRight, BsPersonPlus, BsQuestionCircle, BsShieldCheck, BsPersonVcard, BsCalendar2Check, BsPersonCheck, BsBlockquoteLeft, BsEnvelopeCheck, BsCoin, BsPatchQuestion, BsHourglassTop, BsInfoCircle, BsXOctagon, BsGear, BsGeoAltFill, BsX, BsBoxArrowRight } from "react-icons/bs";
import { FiX } from 'react-icons/fi';
import { FaSortDown, FaXmark } from 'react-icons/fa6'
import { BiSolidShoppingBagAlt } from 'react-icons/bi'
import { AppConfig } from '../../../../appConfig';

// Declare bootstrap for TypeScript
declare const bootstrap: any;

export default function AdminNavbar() {
    const [scroll, setScroll] = useState(false);
    const [current, setCurrent] = useState('');
    const [windowWidth, setWindowWidth] = useState(0);
    const [toggle, setIsToggle] = useState(false);

    const location = usePathname();

    const [userDetails, setUserDetails] = useState<any>(null);

    useEffect(() => {
        const storedDetails = localStorage.getItem('UserDetails');
        if (storedDetails) {
            setUserDetails(JSON.parse(storedDetails));
        }
    }, []);

    const router = useRouter();

    const handleLogout = () => {
        // Clear all localStorage (or specific keys if needed)
        localStorage.clear();

        // Optionally clear sessionStorage as well
        sessionStorage.clear();

        // Redirect to login or home page
        router.push("/#");
    };

    const handleMobileLogout = () => {
        // Close the offcanvas first
        const offcanvasElement = document.getElementById('offcanvasExample');
        if (offcanvasElement) {
            const bsOffcanvas = bootstrap.Offcanvas.getInstance(offcanvasElement);
            if (bsOffcanvas) {
                bsOffcanvas.hide();
            }
        }
        
        // Then perform logout
        handleLogout();
    };

    useEffect(() => {
        if (typeof window === "undefined") return;
        window.scrollTo(0, 0)
        setCurrent(location)

        const handlerScroll = () => {
            if (window.scrollY > 50) {
                setScroll(true)
            } else { setScroll(false) }
        }

        if (typeof window !== "undefined") {
            setWindowWidth(window.innerWidth);
        }

        const handleResize = () => {
            setWindowWidth(window.innerWidth);
        };

        window.addEventListener('scroll', handlerScroll)
        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('scroll', handlerScroll)
            window.removeEventListener('resize', handleResize);
        };
    }, [windowWidth])

    return (
        <>
            <div className={`header header-dark navdark ${scroll ? 'header-fixed' : ''}`} data-sticky-element="">
                <div className="container-fluid">
                    <nav id="navigation" className={windowWidth > 991 ? "navigation navigation-landscape" : "navigation navigation-portrait"}>
                        <div className="nav-header">
                            <Link className="nav-brand" href="/"><img src='/img/buzzupp_logo.png' className="logo" alt="" /></Link>
                            <div className="nav-toggle" onClick={() => setIsToggle(!toggle)}></div>
                            <div className="mobile_nav">
                                <ul>
                                    <li>
                                        <Link data-bs-toggle="offcanvas" href="#offcanvasExample" role="button" aria-controls="offcanvasExample" className="d-inline-flex py-0 pt-1 px-1">
                                            <div className="d-inline-flex w-8 h-8 circle overflow-hidden">
                                                <img 
                                                    src={userDetails?.profileImage || '/img/team-2.jpg'} 
                                                    className="img-fluid rounded-circle" 
                                                    alt="" 
                                                    style={{ width: '35px', height: '35px', objectFit: 'cover' }}
                                                />
                                            </div>
                                        </Link>
                                    </li>

                                </ul>
                            </div>
                        </div>
                        <div className={`nav-menus-wrapper  ${toggle ? 'nav-menus-wrapper-open' : ''}`} style={{ transitionProperty: toggle ? 'none' : 'left' }}>
                            <div className='mobLogos'>
                                <img src='/img/buzzupp_logo_with_black_text.png' className="logo" alt="" />
                            </div>
                            <span className='nav-menus-wrapper-close-button' onClick={() => setIsToggle(!toggle)}>✕</span>

                            <ul className="nav-menu nav-menu-social align-to-right">

                                <li>
                                    <div className="btn-group account-drop">
                                        <Link
                                            href="#"
                                            className="nav-link btn-order-by-filt d-flex align-items-center"
                                            data-bs-toggle="dropdown"
                                            aria-haspopup="true"
                                            aria-expanded="false"
                                        >
                                            <div className="d-inline-flex w-8 h-8 circle overflow-hidden">
                                                <img
                                                    src={userDetails?.profileImage || '/img/team-2.jpg'}
                                                    className="logo rounded-circle"
                                                    alt="Profile"
                                                    style={{ width: '35px', height: '35px', objectFit: 'cover' }}
                                                />
                                            </div>

                                            {/* Name + Role stacked vertically */}
                                            <div className="d-flex flex-column ms-2">
                                                <span className="fw-medium text-light">
                                                    {userDetails?.firstName}
                                                    <FaSortDown className="ms-1" />
                                                </span>
                                                <span className="text-light text-xs">{userDetails?.roleName}</span>
                                            </div>
                                        </Link>


                                        <div className="dropdown-menu pull-right animated flipInX">
                                            <div className="drp_menu_headr bg-primary">
                                                <h4>Hi, {userDetails?.firstName}</h4>
                                                <div className="drp_menu_headr-right"><button type="button" className="btn btn-whites text-dark"><Link href="/dashboard-my-profile"><BsPersonLinesFill className="me-2" />My Profile</Link></button></div>
                                            </div>
                                            <ul>

                                                <li>
                                                    <button
                                                        onClick={handleLogout}
                                                        className="bg-transparent border-0 d-flex align-items-center px-3 py-3" >
                                                        <BsBoxArrowRight className="me-2 fs-5" /> Logout
                                                    </button>
                                                </li>

                                            </ul>
                                        </div>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </nav>
                </div>
            </div>
            <div className="clearfix"></div>

            <div className="offcanvas offcanvas-end offcanvas-menu" tabIndex={-1} id="offcanvasExample" aria-labelledby="offcanvasExampleLabel">
                <div className="offcanvas-header">
                    <button type="button" className="btn-closes" data-bs-dismiss="offcanvas" aria-label="Close"><FaXmark className="" /></button>
                </div>
                <div className="offcanvas-body" id="offcanvasExampleLabel">
                    {/* Mobile Navigation Content - Same as main nav */}
                    <div className="mobile-account-drop mb-4">
                        <div className="d-flex align-items-center mb-3">
                            <div className="d-inline-flex w-10 h-10 circle overflow-hidden me-3">
                                <img
                                    src={userDetails?.profileImage || '/img/team-2.jpg'}
                                    className="rounded-circle"
                                    alt="Profile"
                                    style={{ width: '40px', height: '40px', objectFit: 'cover' }}
                                />
                            </div>
                            <div className="d-flex flex-column">
                                <span className="fw-medium text-dark">{userDetails?.firstName}</span>
                                <span className="text-muted text-xs">{userDetails?.roleName}</span>
                            </div>
                        </div>
                    </div>

                    <ul className="mobile-nav-menu">
                        <li className="mobile-nav-item">
                            <Link 
                                href="/dashboard-my-profile" 
                                className="d-flex align-items-center py-3 text-dark"
                                data-bs-dismiss="offcanvas"
                            >
                                <BsPersonLinesFill className="me-3 fs-5" />
                                <span>My Profile</span>
                            </Link>
                        </li>
                        
                        <li className="mobile-nav-item">
                            <button
                                onClick={handleMobileLogout}
                                className="d-flex align-items-center py-3 text-dark w-100 text-start bg-transparent border-0"
                            >
                                <BsBoxArrowRight className="me-3 fs-5" />
                                <span>Logout</span>
                            </button>
                        </li>
                    </ul>
                </div>
            </div>

        </>
    )
}