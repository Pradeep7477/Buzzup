'use client'
import React, { useEffect, useState } from 'react'
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

import { BsBookmarkStar, BsCalendarEvent, BsChatDots, BsHeart, BsHouseExclamation, BsJournalCheck, BsListUl, BsPass, BsPatchPlus, BsPeople, BsPersonLinesFill, BsQuestionCircle, BsSpeedometer, BsTicketPerforated, BsUiRadiosGrid, BsWallet, BsYelp } from 'react-icons/bs'

export default function AdminSidebar() {
    const [current, setCurrent] = useState('');
    const location = usePathname();
    const [userDetails, setUserDetails] = useState<any>(null);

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
        <div className="col-xl-2 col-lg-3 col-md-12 sidebar-wrapper">
            <div className="user-dashboard-inner border-end border-2 py-5 p-3 d-lg-block d-none">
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
                    </div>
                    <div className="user-nameTitle text-center">
                        <h4 className="lh-base fw-semibold text-light mb-0">Welcome Back</h4>
                        <h6 className="text-light fw-medium opacity-75 mb-0">{userDetails?.firstName}</h6>
                    </div>
                </div>
                <div className="dashboard_Menu">
                    <ul>
                        {userDetails?.roleName === 'Admin' && (
                            <>
                                <li>
                                    <Link href="/dashboard-user" className={`${current === '/dashboard-user' ? 'active' : ''}`}>
                                        <BsJournalCheck className="me-2" />
                                        My Dashboard
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/bussiness-list" className={`${current === '/bussiness-list' ? 'active' : ''}`}>
                                        <BsUiRadiosGrid className="me-2" />
                                        Businesses
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/business-reapproval-list" className={`${current === '/business-reapproval-list' ? 'active' : ''}`}>
                                        <BsUiRadiosGrid className="me-2" />
                                        Businesses Re-approval
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/event-list" className={`${current === '/event-list' ? 'active' : ''}`}>
                                        <BsCalendarEvent className="me-2" />
                                        Events
                                    </Link>
                                </li>
                                <li >
                                    <Link href="/coupon-list" className={`${current === '/coupon-list' ? 'active' : ''}`}>
                                        <BsTicketPerforated className="me-2" />
                                        Coupons
                                    </Link>
                                </li>
                                <li >
                                    <Link href="/query" className={`${current === '/query' ? 'active' : ''}`}>
                                        <BsQuestionCircle className="me-2" />
                                        Queries
                                    </Link>
                                </li>
                                <li >
                                    <Link href="/subscribers-list" className={`${current === '/subscribers-list' ? 'active' : ''}`}>
                                        <BsPeople className="me-2" />
                                        Subscribers
                                    </Link>
                                </li>
                                {/* <li >
                                    <Link href="/claim-business-list" className={`${current === '/claim-business-list' ? 'active' : ''}`}>
                                        <BsListUl className="me-2" />
                                        Claim Business
                                    </Link>
                                </li> */}
                            </>
                        )}

                        {userDetails?.roleName === 'BusinessOwner' && (
                            <>
                                <li>
                                    <Link href="/dashboard-user" className={`${current === '/dashboard-user' ? 'active' : ''}`}>
                                        <BsJournalCheck className="me-2" />
                                        My Dashboard
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/bussiness-list" className={`${current === '/bussiness-list' ? 'active' : ''}`}>
                                        <BsUiRadiosGrid className="me-2" />
                                        Businesses
                                    </Link>
                                </li>
                                <li >
                                    <Link href="/event-list" className={`${current === '/event-list' ? 'active' : ''}`}>
                                        <BsCalendarEvent className="me-2" />
                                        Events
                                    </Link>
                                </li>
                                <li >
                                    <Link href="/coupon-list" className={`${current === '/coupon-list' ? 'active' : ''}`}>
                                        <BsTicketPerforated className="me-2" />
                                        Coupons
                                    </Link>
                                </li>
                            </>
                        )}

                        {userDetails?.roleName === 'User' && (
                            <>

                                <li>
                                    <Link href="/#" className={`${current === '/#' ? 'active' : ''}`}>
                                        <BsHouseExclamation className="me-2" />
                                        Home
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/my-wishlist" className={`${current === '/my-wishlist' ? 'active' : ''}`}>
                                        <BsJournalCheck className="me-2" />
                                        My Wishlist
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/user-review" className={`${current === '/user-review' ? 'active' : ''}`}>
                                        <BsJournalCheck className="me-2" />
                                        My Review
                                    </Link>
                                </li>

                                <li >
                                    <Link href="/user-offers" className={`${current === '/user-offers' ? 'active' : ''}`}>
                                        <BsTicketPerforated className="me-2" />
                                        Coupons
                                    </Link>
                                </li>
                            </>
                        )}
                    </ul>
                </div>
            </div>
        </div>
    )
}