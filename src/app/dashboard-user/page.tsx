'use client'
import { GetDashboardStats } from '../services/business-services';
import { useEffect, useState } from 'react';
import CountUp from 'react-countup';
import { FaStore, FaCalendarCheck, FaUserAlt, FaTicketAlt, FaHeart, FaStar } from 'react-icons/fa';
import AdminNavbar from '../components/navbar/admin-navbar';
import AdminSidebar from '../components/admin/admin-sidebar';
import RecentActivity from '../components/admin/recent-activity';
import BackToTop from '../components/back-to-top';
import RecentUser from '../components/admin/recent-User';

interface Counter {
    icon: React.ElementType;
    iconStyle: string;
    number: number;
    symbol: string;
    title: string;
    bg: string;
}

interface DashboardData {
    activeCouponCount: number;
    inactiveCouponCount: number;
    activeBusinessCount: number;
    activeEventCount: number;
    activeUserCount: number;
    recentUserCount: number;
    favouriteCount: number;
    activeReviewCount: number;
}

export default function Dashboarduser() {
    const [userDetails, setUserDetails] = useState<any>(null);
    const [stats, setStats] = useState<DashboardData>({
        activeCouponCount: 0,
        inactiveCouponCount: 0,
        activeBusinessCount: 0,
        activeEventCount: 0,
        activeUserCount: 0,
        recentUserCount: 0,
        activeReviewCount: 0,
        favouriteCount: 0
    });

    useEffect(() => {
        const storedDetails = localStorage.getItem('UserDetails');
        if (storedDetails) {
            setUserDetails(JSON.parse(storedDetails));
        }
    }, []);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await GetDashboardStats();
                if (response.isSuccessful) {
                    setStats(response.data);
                }
            } catch (error) {
                console.error('Failed to fetch dashboard stats:', error);
            }
        };
        fetchStats();
    }, []);

    const counters: (Counter & { roleName?: string[] })[] = [
        {
            icon: FaStore,
            iconStyle: 'text-primary',
            number: stats.activeBusinessCount,
            symbol: '',
            title: 'Active Businesses',
            bg: 'bg-primary-opacity',
            roleName: ['Admin', 'BusinessOwner']
        },
        {
            icon: FaCalendarCheck,
            iconStyle: 'text-success',
            number: stats.activeEventCount,
            symbol: '',
            title: 'Active Events',
            bg: 'bg-success-opacity',
            roleName: ['Admin', 'BusinessOwner']
        },
        {
            icon: FaUserAlt,
            iconStyle: 'text-warning',
            number: stats.recentUserCount,
            symbol: '',
            title: 'Recent Users',
            bg: 'bg-warning-opacity',
            roleName: ['Admin']
        },
        // {
        //     icon: FaTicketAlt,
        //     iconStyle: 'text-danger',
        //     number: stats.activeCouponCount,
        //     symbol: '',
        //     title: 'Active Coupons',
        //     bg: 'bg-danger-opacity',
        //     roleName: ['Admin']
        // },

        {
            icon: FaHeart,
            iconStyle: "text-danger",
            number: stats.favouriteCount,
            symbol: "",
            title: "Total Favorites",
            bg: "bg-danger-opacity",
            roleName: ['Admin', 'BusinessOwner']
        },
        {
            icon: FaStar,
            iconStyle: "text-warning",
            number: stats.activeReviewCount,
            symbol: "",
            title: "Total Ratings",
            bg: "bg-warning-opacity",
            roleName: ['BusinessOwner']
        },
    ];

    return (
        <>
            <AdminNavbar />

            <section className="p-0">
                <div className="container-fluid p-0">
                    <div className="row user-dashboard g-0">
                        <AdminSidebar />
                        <div className="col-xl-10 col-lg-9 col-md-12 pt-lg-0 pt-5">
                            <div className="user-dashboard-box bg-light">
                                <div className="dashHeader p-xl-5 p-4 pb-xl-0 pb-0 pt-lg-0 pt-5">
                                    <h2 className="fw-medium mb-0">Hello, {userDetails?.firstName}</h2>
                                </div>
                                <div className="dashCaption p-xl-5 p-3 p-md-4">

                                    <div className="row align-items-start g-4 mb-lg-5 mb-4">
                                        {counters
                                            .filter(
                                                (item) =>
                                                    !item.roleName || item.roleName.includes(userDetails?.roleName) // ✅ check role
                                            )
                                            .map((item, index) => {
                                                const Icon = item.icon;
                                                return (
                                                    <div className="col-xl-3 col-lg-6 col-md-6 col-sm-6" key={index}>
                                                        <div className="card rounded-3 position-relative p-4">
                                                            <div
                                                                className={`position-absolute w-30 h-100 start-0 top-0 rounded-end-pill ${item.bg}`}
                                                            >
                                                                <div className="position-absolute top-50 start-50 translate-middle">
                                                                    <Icon className={`fs-1 ${item.iconStyle}`} />
                                                                </div>
                                                            </div>
                                                            <div className="d-flex flex-column align-items-end justify-content-end ht-80">
                                                                <h2 className="mb-0">
                                                                    <CountUp className="ctr" end={item.number} />
                                                                    {item.symbol}
                                                                </h2>
                                                                <p className="text-muted-2 fw-medium mb-0">{item.title}</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                    </div>


                                    {userDetails?.roleName === "BusinessOwner" && (
                                        <div className="row align-items-start g-4 mb-lg-5 mb-4">
                                            <div className="col-xl-6 col-lg-6 col-md-12">
                                                <div className="card rounded-3 shadow-sm">
                                                    <div className="card-header py-3 px-4">
                                                        <h4 className="m-0">Recent Activities</h4>
                                                    </div>
                                                    <RecentActivity />
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                      {userDetails?.roleName === "Admin" && (
                                        <div className="row align-items-start g-4 mb-lg-5 mb-4">
                                            <div className="col-xl-6 col-lg-6 col-md-12">
                                                <div className="card rounded-3 shadow-sm">
                                                    <div className="card-header py-3 px-4">
                                                        <h4 className="m-0">Recent Activities</h4>
                                                    </div>
                                                    <RecentUser />
                                                </div>
                                            </div>
                                        </div>
                                    )}


                                    <div className="row align-items-start g-4">
                                        <div className="col-xl-12 col-lg-12 col-md-12">
                                            <p className="text-muted m-0">@BuzzUpp {new Date().getFullYear()} Design By Soluzione IT Services</p>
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
    );
}
