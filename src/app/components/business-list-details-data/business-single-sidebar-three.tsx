'use client'
import React, { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import dynamic from 'next/dynamic'
import {
    BsBrowserChrome, BsCalendar, BsEnvelope, BsFacebook,
    BsInstagram, BsSuitHeart, BsTwitterX, BsWhatsapp, BsYoutube, BsGeoAlt
} from 'react-icons/bs'
import { BiPhone } from 'react-icons/bi'
import { FaMinus, FaPlus } from 'react-icons/fa6'
import { IconType } from 'react-icons'

const Select = dynamic(() => import('react-select'), { ssr: false })

interface Personal {
    icon: IconType;
    title: string;
    desc: string;
}

interface Social {
    icon: IconType;
    style: string;
}

interface BusinessAddress {
    address: string;
    city: string;
    stateId: string;
    countryId: string;
    zipcode: string;
    longitude: number;
    latitude: number;
}

interface WorkingHour {
    day: string;
    openingTime: string;
    closingTime: string;
}

interface BusinessCoupon {
    id: string;
    code: string;
    discountType: string;
    discountValue: number;
    couponImage: string;
    maxDiscountAmount: number;
    minOrderAmount: number;
    validFrom: string;
    validUntil: string;
    applicableCategories: string[];
    applicableItems: string[];
}

interface BusinessData {
    id: string;
    name: string;
    keywords: string;
    about: string;
    businessTypeId: string;
    galleryImage: string[];
    businessAddress: BusinessAddress;
    workingHours: WorkingHour[];
    ownerName: string;
    firstName: string;
    lastName: string;
    email: string;
    mobileNumber: string;
    logoImageUrl?: string;
    websiteURL?: string;
    businessCoupon: BusinessCoupon[];
}

interface Props {
    businessData: BusinessData;
}

export default function SingleSidebarThree({ businessData }: Props) {
    const [selectedOptions, setSelectedOptions] = useState<object>([]);

    const personal: Personal[] = [
        {
            icon: BsEnvelope,
            title: 'Email',
            desc: businessData?.email || 'pradeep.s@gmail.com'
        },
        {
            icon: BiPhone,
            title: 'Phone No.',
            desc: businessData?.mobileNumber || ''
        },
        {
            icon: BsBrowserChrome,
            title: 'Website',
            desc: businessData?.websiteURL || ''
        },
    ];

    const social: Social[] = [
        { icon: BsFacebook, style: 'color--facebook' },
        { icon: BsTwitterX, style: 'color--twitter' },
        { icon: BsInstagram, style: 'color--instagram' },
        { icon: BsYoutube, style: 'color--pinterest' },
        { icon: BsWhatsapp, style: 'color--whatsapp' },
    ];

    // Function to handle get directions
    const handleGetDirections = () => {
        const { businessAddress } = businessData;

        if (businessAddress?.latitude && businessAddress?.longitude) {
            const url = `https://www.google.com/maps/dir/?api=1&destination=${businessAddress.latitude},${businessAddress.longitude}`;
            window.open(url, '_blank');
        } else if (businessAddress?.address) {
            const fullAddress = `${businessAddress.address}, ${businessAddress.city}, ${businessAddress.stateId} ${businessAddress.zipcode}`;
            const url = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(fullAddress)}`;
            window.open(url, '_blank');
        }
    };

    const getFullAddress = () => {
        const { businessAddress } = businessData;
        if (!businessAddress) return 'Address not available';

        return `${businessAddress.address}, ${businessAddress.city}, ${businessAddress.stateId} ${businessAddress.zipcode}`;
    };

    const handleChange = (selected: any) => {
        setSelectedOptions(selected);
    };

    const options = [/* same menu list */];
    const option2 = [/* same time list */];

    const parseTimeTo24Hour = (timeStr: string): string => {
        if (!timeStr) return '00:00';

        const [time, modifier] = timeStr.split(' ');
        let [hours, minutes] = time.split(':');

        if (hours === '12') {
            hours = '00';
        }

        if (modifier === 'PM') {
            hours = (parseInt(hours, 10) + 12).toString();
        }

        return `${hours.padStart(2, '0')}:${minutes}`;
    };


    const isBusinessOpen = (): boolean => {
        if (!businessData?.workingHours?.length) return false;

        const now = new Date();
        const currentDay = now.toLocaleDateString('en-US', { weekday: 'long' });
        const currentTime = now.getHours().toString().padStart(2, '0') + ':' +
            now.getMinutes().toString().padStart(2, '0');

        const todayHours = businessData.workingHours.find(hour =>
            hour.day.toLowerCase() === currentDay.toLowerCase()
        );

        if (!todayHours) return false;

        const openingTime24 = parseTimeTo24Hour(todayHours.openingTime);
        const closingTime24 = parseTimeTo24Hour(todayHours.closingTime);

        if (openingTime24 === '00:00' && closingTime24 === '00:00') {
            return true;
        }

        if (closingTime24 < openingTime24) {
            return currentTime >= openingTime24 || currentTime <= closingTime24;
        }
        return currentTime >= openingTime24 && currentTime <= closingTime24;
    };

    const formatTimeForDisplay = (timeStr: string): string => {
        return timeStr;
    };


    return (
        <div className="sidebarGroups d-flex flex-column gap-4">
            {businessData.businessCoupon?.length > 0 && (
                <div className="card p-0">
                    <div
                        className="card-header bg-cover ht-150"
                        style={{
                            backgroundImage: `url('${businessData.businessCoupon[0].couponImage || "/img/avatar-bg-2.jpg"}')`
                        }}
                        data-overlay="4"
                    ></div>
                    <div className="card-body px-4">
                        <div className="text-center d-block py-xl-4">
                            <div className="offerTitles d-block mb-4">
                                <h2 className="fw-semibold lh-base m-0">
                                    {businessData.businessCoupon[0].discountValue}
                                    {businessData.businessCoupon[0].discountType === "percentage" ? "% Off" : "₹ Off"}
                                </h2>
                                <p className="text-md text-dark">
                                    On orders above{" "}
                                    <span className="fw-medium">
                                        ₹{businessData.businessCoupon[0].minOrderAmount}
                                    </span>{" "}
                                    (Max Discount: ₹{businessData.businessCoupon[0].maxDiscountAmount})<br />
                                    Valid till{" "}
                                    <span className="fw-medium">
                                        {new Date(businessData.businessCoupon[0].validUntil).toLocaleDateString("en-IN", {
                                            day: "numeric",
                                            month: "long",
                                            year: "numeric",
                                        })}
                                    </span>
                                </p>
                            </div>
                            {/* <div className="couponCodes d-block">
                                <div className="couponCode">
                                    <div className="couponcodeText border-opacity-25">
                                        {businessData.businessCoupon[0].code}
                                    </div>
                                    <div className="copyCoupon">
                                        <Link href="#" className="fw-medium text-sm text-muted text-uppercase">
                                            Copy Code
                                        </Link>
                                    </div>
                                </div>
                            </div> */}
                        </div>
                    </div>
                </div>
            )}

            <div className="card">
                <div
                    className="bg-cover card-header py-3"
                    style={{
                        backgroundImage: `url('${businessData?.logoImageUrl || "/img/liquorImg/club-2.jpg"}')`,
                    }}
                    data-overlay="4"
                >
                    <div className="avatarBox position-relative z-1">
                        <div className="d-flex align-items-center justify-content-start gap-3">
                            <div className="square--80 circle bg-transparents mx-auto p-1 z-2">
                                {/* FIXED: Always provide a src to Image component */}
                                <Image
                                    src={businessData?.logoImageUrl || ""} // Fallback to default image
                                    alt="Avatar"
                                    width={80}
                                    height={80}
                                    className="img-fluid circle"
                                    onError={(e) => {
                                        // Handle broken image URLs
                                        const target = e.target as HTMLImageElement;
                                        target.style.display = 'none';
                                    }}
                                />
                            </div>
                            <div className="listingInfo">
                                <p className="text-md fw-medium text-light mb-0">Posted By</p>
                                <h5 className="text-light mb-0">{businessData?.firstName} {businessData?.lastName}</h5>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="avatarInfo mb-2">
                    {personal.map((item, index) => {
                        const Icon = item.icon;
                        return (
                            <div className="py-3 px-3 border-top" key={index}>
                                <div className="infoFlexio d-flex align-items-center justify-content-start gap-2">
                                    <div className="square--40 rounded bg-light-primary d-flex align-items-center justify-content-center">
                                        <Icon className="text-primary" />
                                    </div>
                                    <div className="infoDetails">
                                        <p className="text-dark lh-base fw-medium fs-6 mb-0">{item.title}</p>
                                        <p className="text-muted lh-base mb-0">
                                            {item.title === "Website" ? (
                                                <a
                                                    href={item.desc.startsWith('http') ? item.desc : `https://${item.desc}`}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-decoration-none text-muted"
                                                >
                                                    {item.desc}
                                                </a>
                                            ) : (
                                                item.desc
                                            )}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                    <div className="py-3 px-3 border-top">
                        <div className="infoFlexio d-flex align-items-start gap-2">
                            <div className="square--40 rounded bg-light-primary d-flex align-items-center justify-content-center flex-shrink-0 mt-1">
                                <BsGeoAlt className="text-primary" />
                            </div>
                            <div className="infoDetails flex-grow-1">
                                <div className="d-flex flex-column">
                                    <div className="mb-2">
                                        <p className="text-dark lh-base fw-medium fs-6 mb-1">Address</p>
                                        <p className="text-muted lh-base mb-0">
                                            {getFullAddress()}
                                        </p>
                                    </div>

                                    <div className="d-flex justify-content-end">
                                        <button
                                            onClick={handleGetDirections}
                                            className="btn btn-primary btn-sm"
                                            style={{
                                                fontSize: '0.8rem',
                                                padding: '0.25rem 0.75rem'
                                            }}
                                        >
                                            <BsGeoAlt className="me-1" />
                                            Get Directions
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="py-3 px-3 border-top">
                        <div className="infoFlexio d-flex flex-column align-items-center justify-content-center gap-3">
                            <div className="text-center">
                                <p className="text-dark lh-base fw-medium fs-6 mb-2">Download BuzzUpp App</p>
                                <p className="text-muted lh-base mb-3 text-sm">
                                    Scan QR code to download our mobile application
                                </p>
                            </div>
                            <div className="qr-code-container text-center">
                                <Image
                                    src="/img/BuzzUpp_APK.png"
                                    alt="BuzzUpp App QR Code"
                                    width={150}
                                    height={150}
                                    className="img-fluid border rounded"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="card-footer bg-white border-top">
                    <div className="d-flex align-items-center justify-content-center gap-3">
                        {social.map((item, index) => {
                            const Icon = item.icon;
                            return (
                                <div className="flexSocial" key={index}>
                                    <Link href="#" className="square--40 circle border">
                                        <Icon className={item.style} />
                                    </Link>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            <div className="card">
                <div className="card-header py-3">
                    <div className="headerFirst"><h6>Opening Hours</h6></div>
                    <div className="headerLast">
                        <span className={`badge badge-xs rounded-pill ${isBusinessOpen() ? 'badge-success' : 'badge-danger'}`}>
                            {isBusinessOpen() ? 'Now Open' : 'Closed'}
                        </span>
                    </div>
                </div>
                <div className="card-body p-0">
                    <div className="openingsInfo">
                        {businessData?.workingHours?.map((hour, index) => {
                            const isToday = new Date().toLocaleDateString('en-US', { weekday: 'long' }).toLowerCase() === hour.day.toLowerCase();

                            return (
                                <div className={`py-3 px-3 border-top ${isToday ? 'bg-light-primary' : ''}`} key={index}>
                                    <div className="infoFlexio d-flex align-items-center justify-content-between">
                                        <div className="d-flex align-items-center gap-2">
                                            <p className="text-dark text-md fw-medium lh-base mb-0">
                                                {hour.day}
                                                {/* {isToday && <span className="badge badge-xs badge-primary ms-2">Today</span>} */}
                                            </p>
                                        </div>
                                        <div className="text-end">
                                            <p className="text-dark text-sm fw-medium lh-base mb-0">
                                                {formatTimeForDisplay(hour.openingTime)} - {formatTimeForDisplay(hour.closingTime)}
                                            </p>
                                            {isToday && (
                                                <p className="text-xs text-muted mb-0">
                                                    {isBusinessOpen() ? 'Closes at ' + formatTimeForDisplay(hour.closingTime) : 'Opens at ' + formatTimeForDisplay(hour.openingTime)}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    )
}