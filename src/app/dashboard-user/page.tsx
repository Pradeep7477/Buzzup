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
import { invoiceData } from '../data/data';
import { GetActiveUsers, GetInActiveUsers, UpdateUserStatus } from '../services/admin-services';
import { BsGearFill } from 'react-icons/bs';
import SweetAlertService from '../services/SweetAlertService';

interface Counter {
    icon: React.ElementType;
    iconStyle: string;
    number: number;
    symbol: string;
    title: string;
    bg: string;
}
interface User {
    id: string;
    profileImageUrl: string;
    firstName: string;
    lastName: string;
    email: string;
    mobileNumber: string;
    roleName: string;
    createdOn: string;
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
    const [searchTerm, setSearchTerm] = useState<string>('');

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
    const [activeUserList, setActiveUserList] = useState<User[]>([]);
    const [inActiveUserList, setInActiveUserList] = useState<User[]>([]);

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
            title: 'Publish Businesses',
            bg: 'bg-primary-opacity',
            roleName: ['Admin', 'BusinessOwner']
        },
        {
            icon: FaCalendarCheck,
            iconStyle: 'text-success',
            number: stats.activeEventCount,
            symbol: '',
            title: 'Publish Events',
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
    useEffect(() => {
        fetchUsers();
    }, []);
    const fetchUsers = async () => {
        try {
            const active = await GetActiveUsers();
            const inactive = await GetInActiveUsers();
            setActiveUserList(active.data);
            setInActiveUserList(inactive.data);
        } catch (error: any) {
            SweetAlertService.failed({
                data: { message: error?.response?.data?.messageDetail?.message || "Error fetching users:" },
                message: "Error fetching users:",
            });
        }
    };
    const filterUsers = (users: User[] | null) => {
        if (!users) return [];
        return users.filter(user =>
            `${user.firstName} ${user.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.roleName.toLowerCase().includes(searchTerm.toLowerCase())
        );
    };




    const handleDeactivate = async (userId: string, userName: string) => {
        try {
            const confirmed = await SweetAlertService.confirm(
                "Are you sure?",
                `Do you really want to deactivate ${userName}?`
            );

            if (!confirmed) return;

            const response = await UpdateUserStatus(userId, false); // pass false to deactivate
            SweetAlertService.success({
                message: response?.messageDetail?.message || "User deactivated successfully!",
            });

            fetchUsers();
        } catch (error: any) {
            SweetAlertService.failed({
                data: { message: error?.response?.data?.messageDetail?.message || "Failed to deactivate user" },
                message: "Error occurred while updating status",
            });
        }
    };
    const handleActivate = async (userId: string, userName: string) => {
        try {
            const confirmed = await SweetAlertService.confirm(
                "Are you sure?",
                `Do you want to activate ${userName}?`
            );

            if (!confirmed) return;

            const response = await UpdateUserStatus(userId, true); // pass true to activate
            SweetAlertService.success({
                message: response?.messageDetail?.message || "User activated successfully!",
            });

            fetchUsers();
        } catch (error: any) {
            SweetAlertService.failed({
                data: { message: error?.response?.data?.messageDetail?.message || "Failed to activate user" },
                message: "Error occurred while updating status",
            });
        }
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
                                            <div className="col-xl-12 col-lg-12 col-md-12">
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
                                            <div className="col-xl-12 col-lg-12 col-md-12">
                                                <div className="card rounded-3 shadow-sm">
                                                    <div className="card-header py-3 px-4">
                                                        <h4 className="m-0">Recent Activities</h4>
                                                    </div>
                                                    <RecentUser />
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                    {userDetails?.roleName === "Admin" && (
                                        <div className="container p-0 m-0">
                                            <div className="card rounded-3 shadow-sm usersCard">
                                                {/* <div className="card-header px-4">
                                                <h4>View All Users</h4>
                                            </div> */}
                                                <div className="card-header flex-wrap gap-3 px-4">
                                                    <div className="cardTitle">
                                                        <h4>View All Users</h4>
                                                    </div>
                                                    <div className="headerInformations">
                                                        <div className="d-flex align-items-center justify-content-start justify-content-md-between flex-wrap gap-3">
                                                            <div className="singleCaps">
                                                                <div className="form-group position-relative m-0">
                                                                    <input
                                                                        type="text"
                                                                        className="form-control form-control-md bg-light border-0 ps-5"
                                                                        placeholder="Search users by name, email or role..."
                                                                        value={searchTerm}
                                                                        onChange={(e) => setSearchTerm(e.target.value)}
                                                                    />
                                                                    <span className="position-absolute top-50 start-0 translate-middle-y ms-3">
                                                                        <i className="fa-solid fa-magnifying-glass"></i>
                                                                    </span>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="card-body px-4 usersCardBody">
                                                    <ul className="nav nav-pills mb-3" id="user-tab" role="tablist">
                                                        <li className="nav-item" role="presentation">
                                                            <button className="nav-link active" id="active-tab" data-bs-toggle="pill" data-bs-target="#active" type="button" role="tab" aria-controls="active" aria-selected="true">
                                                                Active Users
                                                            </button>
                                                        </li>
                                                        <li className="nav-item" role="presentation">
                                                            <button className="nav-link" id="inactive-tab" data-bs-toggle="pill" data-bs-target="#inactive" type="button" role="tab" aria-controls="inactive" aria-selected="false">
                                                                Inactive Users
                                                            </button>
                                                        </li>
                                                    </ul>
                                                    <div className="tab-content" id="user-tabContent">
                                                        <div className="tab-pane fade show active" id="active" role="tabpanel" aria-labelledby="active-tab" tabIndex={0}>
                                                            <table className="table table-striped">
                                                                <thead>
                                                                    <tr>
                                                                        <th>Profile</th>
                                                                        <th>Name</th>
                                                                        <th>Email</th>
                                                                        <th>Mobile Number</th>
                                                                        <th>Role</th>
                                                                        <th>Created On</th>
                                                                    </tr>
                                                                </thead>
                                                                <tbody>
                                                                    {filterUsers(activeUserList).length > 0 ? (
                                                                        filterUsers(activeUserList).map((user: User, index: number) => (
                                                                            <tr key={index}>
                                                                                <td>
                                                                                    {user.profileImageUrl ? (
                                                                                        <img
                                                                                            src={user.profileImageUrl}
                                                                                            alt="profile"
                                                                                            width="40"
                                                                                            height="40"
                                                                                            className="rounded-circle"
                                                                                            style={{ objectFit: "cover" }}
                                                                                        />
                                                                                    ) : userDetails?.profileImage ? (
                                                                                        <img
                                                                                            src={userDetails.profileImage}
                                                                                            alt="Profile"
                                                                                            width="40"
                                                                                            height="40"
                                                                                            className="rounded-circle"
                                                                                            style={{ objectFit: "cover" }}
                                                                                        />
                                                                                    ) : (
                                                                                        <div
                                                                                            className="rounded-circle bg-secondary text-white d-flex align-items-center justify-content-center"
                                                                                            style={{ width: "40px", height: "40px" }}
                                                                                        >
                                                                                            {(user.firstName?.charAt(0) || '')}
                                                                                            {(user.lastName?.charAt(0) || '')}
                                                                                        </div>
                                                                                    )}
                                                                                </td>

                                                                                <td>{user.firstName} {user.lastName}</td>
                                                                                <td>{user.email}</td>
                                                                                <td>{user.mobileNumber}</td>
                                                                                <td>{user.roleName}</td>
                                                                                <td>{user.createdOn ? new Date(user.createdOn).toLocaleDateString('en-GB') : ''}</td>
                                                                                <td>
                                                                                    <div className="d-flex align-items-center justify-content-start gap-3">
                                                                                        {/* Action Dropdown */}
                                                                                        <div className="dropdown">
                                                                                            <button
                                                                                                className="btn btn-sm btn-primary fw-medium rounded-pill dropdown-toggle"
                                                                                                type="button"
                                                                                                id={`actionDropdown-${user.email}`}  // Using email as unique key
                                                                                                data-bs-toggle="dropdown"
                                                                                                aria-expanded="false"
                                                                                            >
                                                                                                <BsGearFill className="me-1" /> Action
                                                                                            </button>
                                                                                            <ul className="dropdown-menu" aria-labelledby={`actionDropdown-${user.email}`}>
                                                                                                <li>
                                                                                                    <button
                                                                                                        className="dropdown-item"
                                                                                                        onClick={() => handleDeactivate(user.id, `${user.firstName} ${user.lastName}`)}
                                                                                                    >
                                                                                                        Deactivate
                                                                                                    </button>
                                                                                                </li>
                                                                                            </ul>
                                                                                        </div>
                                                                                    </div>
                                                                                </td>
                                                                            </tr>
                                                                        ))
                                                                    ) : (
                                                                        <tr>
                                                                            <td colSpan={6} className="text-center">No active users found.</td>
                                                                        </tr>
                                                                    )}
                                                                </tbody>


                                                            </table>
                                                        </div>
                                                        <div className="tab-pane fade" id="inactive" role="tabpanel" aria-labelledby="inactive-tab" tabIndex={0}>
                                                            <table className="table table-striped">
                                                                <thead>
                                                                    <tr>
                                                                        <th>Profile</th>
                                                                        <th>Name</th>
                                                                        <th>Email</th>
                                                                        <th>Mobile Number</th>
                                                                        <th>Role</th>
                                                                        <th>Created On</th>
                                                                    </tr>
                                                                </thead>
                                                                <tbody>
                                                                    {filterUsers(inActiveUserList).length > 0 ? (
                                                                        filterUsers(inActiveUserList).map((user, index) => (
                                                                            <tr key={index}>
                                                                                <td>
                                                                                    {user.profileImageUrl ? (
                                                                                        <img
                                                                                            src={user.profileImageUrl}
                                                                                            alt="profile"
                                                                                            width="40"
                                                                                            height="40"
                                                                                            className="rounded-circle"
                                                                                            style={{ objectFit: "cover" }}
                                                                                        />
                                                                                    ) : userDetails?.profileImage ? (
                                                                                        <img
                                                                                            src={userDetails.profileImage}
                                                                                            alt="Profile"
                                                                                            width="40"
                                                                                            height="40"
                                                                                            className="rounded-circle"
                                                                                            style={{ objectFit: "cover" }}
                                                                                        />
                                                                                    ) : (
                                                                                        <div
                                                                                            className="rounded-circle bg-secondary text-white d-flex align-items-center justify-content-center"
                                                                                            style={{ width: "40px", height: "40px" }}
                                                                                        >
                                                                                            {(user.firstName?.charAt(0) || '')}
                                                                                            {(user.lastName?.charAt(0) || '')}
                                                                                        </div>
                                                                                    )}
                                                                                </td>

                                                                                <td>{user.firstName} {user.lastName}</td>
                                                                                <td>{user.email}</td>
                                                                                <td>{user.mobileNumber}</td>
                                                                                <td>{user.roleName}</td>
                                                                                <td>{new Date(user.createdOn).toLocaleDateString()}</td>
                                                                                <td>
                                                                                    <div className="d-flex align-items-center justify-content-start gap-3">
                                                                                        <div className="dropdown">
                                                                                            <button
                                                                                                className="btn btn-sm btn-primary fw-medium rounded-pill dropdown-toggle"
                                                                                                type="button"
                                                                                                id={`actionDropdown-${user.email}`}
                                                                                                data-bs-toggle="dropdown"
                                                                                                aria-expanded="false"
                                                                                            >
                                                                                                <BsGearFill className="me-1" /> Action
                                                                                            </button>
                                                                                            <ul className="dropdown-menu" aria-labelledby={`actionDropdown-${user.email}`}>
                                                                                                <li>
                                                                                                    <button
                                                                                                        className="dropdown-item"
                                                                                                        onClick={() => handleActivate(user.id, `${user.firstName} ${user.lastName}`)}
                                                                                                    >
                                                                                                        Activate
                                                                                                    </button>
                                                                                                </li>
                                                                                            </ul>
                                                                                        </div>
                                                                                    </div>
                                                                                </td>


                                                                            </tr>
                                                                        ))
                                                                    ) : (
                                                                        <tr><td colSpan={5} className="text-center">No inactive users found.</td></tr>
                                                                    )}
                                                                </tbody>
                                                            </table>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    )}



                                    <div className="row align-items-start g-4">
                                        <div className="col-xl-12 col-lg-12 col-md-12">
                                            <p className="text-muted m-0">© BuzzUpp {new Date().getFullYear()} Design By Soluzione IT Services</p>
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
