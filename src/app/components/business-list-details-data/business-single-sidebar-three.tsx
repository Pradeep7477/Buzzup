'use client'
import React, { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import dynamic from 'next/dynamic'
import {
    BsBrowserChrome, BsCalendar, BsEnvelope, BsFacebook,
    BsInstagram, BsSuitHeart, BsTwitterX, BsWhatsapp, BsYoutube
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
}

interface WorkingHour {
    day: string;
    openingTime: string;
    closingTime: string;
}

// interface BusinessData {
//     ownerName: string;
//     businessAddress: BusinessAddress;
//     logoImageUrl: string;
//     workingHours: WorkingHour[];
//     galleryImage: string[];
//     // You can expand this interface as needed
// }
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
    website?: string; // Optional if not always available
    // Add other fields as needed...
}


interface Props {
    businessData: BusinessData;
}

export default function SingleSidebarThree({ businessData }: Props) {
    debugger
    const [selectedOptions, setSelectedOptions] = useState<object>([]);
    const [guests, setGuests] = useState<boolean>(false);
    const [adults, setAdults] = useState<number>(1);
    const [children, setChildren] = useState<number>(0);

    const personal: Personal[] = [
        {
            icon: BsEnvelope,
            title: 'Email',
            desc: 'pradeep.s@gmail.com' // Optional: replace with dynamic email if available
        },
        {
            icon: BiPhone,
            title: 'Phone No.',
            desc: '+91 747 706 1782' // Optional: replace with dynamic phone if available
        },
        {
            icon: BsBrowserChrome,
            title: 'Website',
            desc: 'https://www.solzit.com/' // Optional: replace with dynamic website if available
        },
    ];

    const social: Social[] = [
        { icon: BsFacebook, style: 'color--facebook' },
        { icon: BsTwitterX, style: 'color--twitter' },
        { icon: BsInstagram, style: 'color--instagram' },
        { icon: BsYoutube, style: 'color--pinterest' },
        { icon: BsWhatsapp, style: 'color--whatsapp' },
    ];

    const handleChange = (selected: any) => {
        setSelectedOptions(selected);
    };

    const options = [/* same menu list */];
    const option2 = [/* same time list */];

    return (
        <div className="sidebarGroups d-flex flex-column gap-4">

            {/* Profile Card */}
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
                                <Image
                                    src={businessData?.logoImageUrl || "/img/icon.png"}
                                    alt="Avatar"
                                    width={80}
                                    height={80}
                                    className="img-fluid circle"
                                />
                            </div>
                            <div className="listingInfo">
                                <p className="text-md fw-medium text-light mb-0">Posted By</p>
                                <h5 className="text-light mb-0">{businessData?.ownerName || "N/A"}</h5>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="avatarInfo mb-2">
                    {[
                        {
                            icon: BsEnvelope,
                            title: "Email",
                            desc: businessData?.email || "N/A",
                        },
                        {
                            icon: BiPhone,
                            title: "Phone No.",
                            desc: businessData?.mobileNumber || "N/A",
                        },
                        {
                            icon: BsBrowserChrome,
                            title: "Website",
                            desc: businessData?.website || "https://www.solzit.com",
                        },
                    ].map((item, index) => {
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
                                                    href={item.desc}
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


            {/* Booking Form */}
            {/* <div className="card overflow-visible">
                <div className="card-header py-3">
                    <div className="headerFirst"><h6><BsCalendar className="me-2" />Book Your Table</h6></div>
                </div>
                <div className="p-xl-4 p-3">
                    <div className="contactForm position-relative"> */}
            {/* Date Picker */}
            {/* <div className="form-group form-border">
                            <input type="text" className="form-control fw-medium" placeholder="Choose A Date" />
                        </div> */}

            {/* Time Picker */}
            {/* <div className="form-group form-border">
                            <Select className="choosetime form-control" options={option2} />
                        </div> */}

            {/* Guest Picker */}
            {/* <div className="form-group form-border">
                            <div className="booking-form__input guests-input mixer-auto">
                                <button type="button" onClick={() => setGuests(!guests)}>
                                    <span>{adults} Guest</span> <span>{children} Children</span>
                                </button>
                                <div className={`guests-input__options ${guests ? 'open' : ''}`}>
                                    <div>
                                        <span className="guests-input__ctrl minus" onClick={() => setAdults(Math.max(1, adults - 1))}><FaMinus /></span>
                                        <span className="guests-input__value">{adults} Guests</span>
                                        <span className="guests-input__ctrl plus" onClick={() => setAdults(adults + 1)}><FaPlus /></span>
                                    </div>
                                    <div>
                                        <span className="guests-input__ctrl minus" onClick={() => setChildren(Math.max(0, children - 1))}><FaMinus /></span>
                                        <span className="guests-input__value">{children} Children</span>
                                        <span className="guests-input__ctrl plus" onClick={() => setChildren(children + 1)}><FaPlus /></span>
                                    </div>
                                </div>
                            </div>
                        </div> */}

            {/* Feature Picker */}
            {/* <div className="form-group form-border">
                            <Select className="features form-control" isMulti options={options} value={selectedOptions} onChange={handleChange} />
                        </div> */}

            {/* Submit Button */}
            {/* <div className="form-group">
                            <button type="button" className="btn btn-primary rounded-pill fw-medium w-100">Booking Request</button>
                        </div>
                    </div>
                </div>
            </div> */}

            {/* Opening Hours */}
            <div className="card">
                <div className="card-header py-3">
                    <div className="headerFirst"><h6>Opening Hours</h6></div>
                    <div className="headerLast"><span className="badge badge-xs badge-success rounded-pill">Now Open</span></div>
                </div>
                <div className="card-body p-0">
                    <div className="openingsInfo">
                        {businessData?.workingHours?.map((hour, index) => (
                            <div className="py-3 px-3 border-top" key={index}>
                                <div className="infoFlexio d-flex align-items-center justify-content-between">
                                    <p className="text-dark text-md fw-medium lh-base mb-0">{hour.day}</p>
                                    <p className="text-dark text-sm fw-medium lh-base mb-0">{hour.openingTime} - {hour.closingTime}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Bookmark + Share */}
            <div className="card">
                <div className="card-body px-3">
                    <div className="form-group mb-1">
                        <button type="button" className="btn btn-whites border rounded-pill fw-medium w-100"><BsSuitHeart className="me-2" />Bookmark This Listing</button>
                    </div>
                    <div className="form-group text-center mb-4">
                        <p className="text-md">45 People Bookmark This Place</p>
                    </div>
                    <div className="form-group m-0">
                        <div className="d-flex align-items-center justify-content-between flex-wrap gap-2">
                            <button type="button" className="btn btn-md btn-whites border rounded-pill color--facebook flex-fill">Facebook</button>
                            <button type="button" className="btn btn-md btn-whites border rounded-pill color--twitter flex-fill">Twitter</button>
                            <button type="button" className="btn btn-md btn-whites border rounded-pill color--instagram flex-fill">Instagram</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
