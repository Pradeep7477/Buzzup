'use client'
import React, { useEffect, useState } from 'react'
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

import { BsBookmarkStar, BsCalendarEvent, BsChatDots, BsHeart, BsJournalCheck, BsListUl, BsPass, BsPatchPlus, BsPeople, BsPersonLinesFill, BsQuestionCircle, BsSpeedometer, BsTicketPerforated, BsUiRadiosGrid, BsWallet, BsYelp } from 'react-icons/bs'

export default function AdminSidebar() {
    const [current, setCurrent] = useState('');
    const location = usePathname();
    const [userDetails, setUserDetails] = useState<any>(null); // or use an interface for better typing

    useEffect(() => {
        const storedDetails = localStorage.getItem('UserDetails');
        if (storedDetails) {
            setUserDetails(JSON.parse(storedDetails));
        }
    }, []);

    useEffect(() => {
        setCurrent(location)
    })
    return (
        <div className="col-xl-2 col-lg-3 col-md-12">
            <div className="user-dashboard-inner h-100 border-end border-2 py-5 p-3 d-lg-block d-none">
                <div className="dashboard_users mb-4">
                    <div className="square--80 circle mx-auto mb-1">
                        <Image
                            src={userDetails?.profileImage || '/img/team-2.jpg'}
                            width={0}
                            height={0}
                            sizes="100vw"
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            className="img-fluid rounded-circle"
                            alt="User Image"
                        />

                        {/* <Image src='/img/team-2.jpg' width={0} height={0} sizes='100vw' style={{ width: '100%', height: '100%' }} className="img-fluid circle" alt="User Image" /> */}
                    </div>
                    <div className="user-nameTitle text-center">
                        <h4 className="lh-base fw-semibold text-light mb-0">Welcome Back</h4>
                        <h6 className="text-light fw-medium opacity-75 mb-0">{userDetails?.firstName}</h6>
                    </div>
                </div>
                <div className="dashboard_Menu">
                    {/* <ul>
                    <li><Link href="/dashboard-user" className={`${current === '/dashboard-user' ? 'active' : ''}`}><BsSpeedometer className="me-2"/>Dashboard Area</Link></li>
                    <li><Link href="/dashboard-my-profile" className={`${current === '/dashboard-my-profile' ? 'active' : ''}`}><BsPersonLinesFill className="me-2"/>My Profile</Link></li>
                    <li><Link href="/dashboard-my-bookings" className={`${current === '/dashboard-my-bookings' ? 'active' : ''}`}><BsJournalCheck className="me-2"/>My Bookings</Link></li>
                    <li><Link href="/dashboard-my-listings" className={`${current === '/dashboard-my-listings' ? 'active' : ''}`}><BsUiRadiosGrid className="me-2"/>My Listings</Link></li>
                    <li><Link href="/dashboard-bookmarks" className={`${current === '/dashboard-bookmarks' ? 'active' : ''}`}><BsBookmarkStar className="me-2"/>Bookmarkes</Link></li>
                    <li><Link href="/dashboard-messages" className={`${current === '/dashboard-messages' ? 'active' : ''}`}><BsChatDots className="me-2"/>Messages<span className="notti_coun style-1">3</span></Link></li>
                    <li><Link href="/dashboard-reviews" className={`${current === '/dashboard-reviews' ? 'active' : ''}`}><BsYelp className="me-2"/>Reviews</Link></li>
                    <li><Link href="/dashboard-wallet" className={`${current === '/dashboard-wallet' ? 'active' : ''}`}><BsWallet className="me-2"/>Wallet</Link></li>
                    <li><Link href="/dashboard-add-listing" className={`${current === '/dashboard-add-listing' ? 'active' : ''}`}><BsPatchPlus className="me-2"/>Add Listing</Link></li>
                </ul> */}\

                    <ul>

                        {userDetails?.roleName === 'User' && (

                            // <li className={`${current === '/comparison-store' ? 'active' : ''}`}><Link href="/comparison-store" className='d-flex'><BsUiRadiosGrid className="me-1 align-self-center" />Comparison Business </Link></li>
                            <li className={`${current === '/my-wishlist' ? 'active' : ''}`}><Link href="/my-wishlist" className='d-flex'><BsHeart  className="me-1 align-self-center" />My Wishlist </Link></li>
                            // <li></li>

                        )}
                        {userDetails?.roleName === 'Admin' && (
                            <>
                                <li>
                                    <Link href="/dashboard-user" className={`${current === '/dashboard-user' ? 'active' : ''}`}>
                                        <BsJournalCheck className="me-2" />
                                        My Dashboard
                                    </Link>
                                </li>
                                {/* <li>
                                    <Link href="/dashboard-my-bookings" className={`${current === '/dashboard-my-bookings' ? 'active' : ''}`}>
                                        <BsJournalCheck className="me-2" />
                                        My Bookings
                                    </Link>
                                    </li> */}
                                    <li>
                                        <Link href="/bussiness-list" className={`${current === '/bussiness-list' ? 'active' : ''}`}>
                                            <BsUiRadiosGrid className="me-2" />
                                            Business List
                                        </Link>
                                    </li>
                                    <li className={`${current === '/event-list' ? 'active' : ''}`}>
                                        <Link href="/event-list" className="d-flex">
                                            <BsCalendarEvent className="me-1 align-self-center" />
                                            Event List
                                        </Link>
                                    </li>
                                    <li className={`${current === '/coupon-list' ? 'active' : ''}`}>
                                        <Link href="/coupon-list" className="d-flex">
                                            <BsTicketPerforated className="me-1 align-self-center" />
                                            Coupon List
                                        </Link>
                                    </li>
                                    <li className={`${current === '/query' ? 'active' : ''}`}>
                                        <Link href="/query" className="d-flex">
                                            <BsQuestionCircle className="me-1 align-self-center" />
                                            Query List
                                        </Link>
                                    </li>
    
                                    <li className={`${current === '/subscribers-list' ? 'active' : ''}`}>
                                        <Link href="/subscribers-list" className="d-flex">
                                            <BsPeople className="me-1 align-self-center" />
                                            Subscribers List
                                        </Link>
                                    </li>
    
                                       <li className={`${current === '/claim-business-list' ? 'active' : ''}`}>
                                        <Link href="/claim-business-list" className="d-flex">
                                           <BsListUl className="me-1 align-self-center" />
                                            Claim Business List
                                        </Link>
                                    </li>
                                {/* <li className={`${current === '/review' ? 'active' : ''}`}>
                                    <Link href="/review" className="d-flex">
                                        <BsYelp className="me-1 align-self-center" />
                                        Review List
                                    </Link>
                                </li> */}
                                <li className={`${current === '/my-wishlist' ? 'active' : ''}`}><Link href="/my-wishlist" className='d-flex'><BsHeart  className="me-1 align-self-center" />My Wishlist </Link></li>

                            </>
                        )}

                        {userDetails?.roleName === 'BusinessOwner' && (
                            <>
                                {/* <li>
                                    <Link href="/dashboard-my-bookings" className={`${current === '/dashboard-my-bookings' ? 'active' : ''}`}>
                                        <BsJournalCheck className="me-2" />
                                        My Bookings
                                    </Link>
                                </li> */}
                                <li>
                                    <Link href="/dashboard-user" className={`${current === '/dashboard-user' ? 'active' : ''}`}>
                                        <BsJournalCheck className="me-2" />
                                        My Dashboard
                                    </Link>
                                </li>

                                <li>
                                    <Link href="/bussiness-list" className={`${current === '/bussiness-list' ? 'active' : ''}`}>
                                        <BsUiRadiosGrid className="me-2" />
                                        Business List
                                    </Link>
                                </li>
                                <li className={`${current === '/event-list' ? 'active' : ''}`}>
                                    <Link href="/event-list" className="d-flex">
                                        <BsCalendarEvent className="me-1 align-self-center" />
                                        Event List
                                    </Link>
                                    <li className={`${current === '/coupon-list' ? 'active' : ''}`}>
                                        <Link href="/coupon-list" className="d-flex">
                                            <BsTicketPerforated className="me-1 align-self-center" />
                                            Coupon List
                                        </Link>
                                    </li>
                                </li>
                                {/* <li className={`${current === '/claim-business' ? 'active' : ''}`}>
                                    <Link href="/claim-business" className='d-flex'>
                                        <BsUiRadiosGrid className="me-1 align-self-center" />
                                        Claim Business
                                    </Link>
                                </li> */}
                                <li className={`${current === '/my-wishlist' ? 'active' : ''}`}><Link href="/my-wishlist" className='d-flex'><BsHeart  className="me-1 align-self-center" />My Wishlist </Link></li>

                            </>

                        )}

                        {/* <li><Link href="/bussiness-list" className={`${current === '/bussiness-list' ? 'active' : ''}`}><BsUiRadiosGrid className="me-2" />Business List</Link></li>
                        <li className={`${current === '/business-add-listing' ? 'active' : ''}`}><Link href="/business-add-listing" className='d-flex'><BsPatchPlus className="me-1 align-self-center" />Add Business</Link></li>
                        <li className={`${current === '/event-list' ? 'active' : ''}`}><Link href="/event-list" className='d-flex'><BsUiRadiosGrid className="me-1 align-self-center" />Event List</Link></li>
                        <li className={`${current === '/add-events' ? 'active' : ''}`}><Link href="/add-events" className='d-flex'><BsPatchPlus className="me-1 align-self-center" />Add Event</Link></li> */}
                    </ul>
                </div>
            </div>
        </div>
    )
}
