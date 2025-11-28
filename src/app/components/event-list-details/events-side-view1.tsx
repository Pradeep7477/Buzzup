'use client'

import React, { useState } from 'react'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import Image from 'next/image'

const Select = dynamic(() => import('react-select'), { ssr: false })

import {
    BsBrowserChrome,
    BsCalendar,
    BsEnvelope,
    BsFacebook,
    BsInstagram,
    BsSuitHeart,
    BsTwitterX,
    BsWhatsapp,
    BsYoutube,
    BsGeoAlt
} from 'react-icons/bs'

import { BiPhone } from 'react-icons/bi'
import { FaMinus, FaPlus } from 'react-icons/fa6'
import { IconType } from 'react-icons'

interface Personal {
    icon: IconType
    title: string
    desc: string
}

interface Social {
    icon: IconType
    style: string
}

interface TimeTable {
    day: string
    time: string
}

interface EventData {
    id: string
    title: string
    organizer: string
    description: string
    media: string
    mediaType: string
    galleryImages: string[]
    getTicketLists: Array<{
        image: string
        title: string
        tag: string
        price: string
    }>
    features: Array<{
        id: string
        featureName: string
    }>
    date: string
    time: string
    location: string
    category: string
    status: string
    isFeatured: boolean
    email: string
    socialMediaURL: string
    contactNumber: string
    longitude: number
    latitude: number
}

interface Props {
    eventData: EventData
}

export default function SingleSidebarEvent({ eventData }: Props) {
    const [selectedOptions, setSelectedOptions] = useState<object>([])
    const [guests, setGuests] = useState(false);
    const [adults, setAdults] = useState(1);
    const [couples, setCouples] = useState(0);
    const [children, setChildren] = useState<number>(0)

    const personal: Personal[] = [
        {
            icon: BsEnvelope,
            title: 'Organizer Email',
            desc: eventData?.email || 'Soluzione.S@Solzit.com'
        },
        {
            icon: BiPhone,
            title: 'Contact No.',
            desc: eventData?.contactNumber || '+91 74770 61782'
        },
        {
            icon: BsBrowserChrome,
            title: 'Event Page',
            desc: eventData?.socialMediaURL || 'https://chugcartapp-dev.azurewebsites.net/'
        }
    ]

    const social: Social[] = [
        { icon: BsFacebook, style: 'color--facebook' },
        { icon: BsTwitterX, style: 'color--twitter' },
        { icon: BsInstagram, style: 'color--instagram' },
        { icon: BsYoutube, style: 'color--youtube' },
        { icon: BsWhatsapp, style: 'color--whatsapp' }
    ]

    const options = [
        { value: 'vip', label: 'VIP Access' },
        { value: 'backstage', label: 'Backstage Pass' },
        { value: 'meals', label: 'Meal Package' },
        { value: 'drinks', label: 'Unlimited Drinks' }
    ]

    const option2 = [
        { value: '1', label: '06:00 PM' },
        { value: '2', label: '07:00 PM' },
        { value: '3', label: '08:00 PM' },
        { value: '4', label: '09:00 PM' },
        { value: '5', label: '10:00 PM' }
    ]

    const timeTable: TimeTable[] = [
        { day: 'Friday', time: '6:00 PM - 1:00 AM' },
        { day: 'Saturday', time: '6:00 PM - 2:00 AM' },
        { day: 'Sunday', time: '5:00 PM - 12:00 AM' }
    ]

    // Improved function to handle get directions
    const handleGetDirections = () => {
        try {
            const { latitude, longitude, location } = eventData || {};

            // Check if we have valid coordinates
            if (latitude && longitude && !isNaN(latitude) && !isNaN(longitude)) {
                const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`;
                window.open(googleMapsUrl, '_blank');
                return;
            }

            if (location) {
                const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(location)}`;
                window.open(googleMapsUrl, '_blank');
                console.log('Opening directions with address:', location);
                return;
            }
            window.open('https://www.google.com/maps', '_blank');

        } catch (error) {
            window.open('https://www.google.com/maps', '_blank');
        }
    }

    const handleGetDirectionsAlternative = () => {
        try {
            const { latitude, longitude, location } = eventData || {};

            if (latitude && longitude && !isNaN(latitude) && !isNaN(longitude)) {
                const url1 = `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`;

                const url2 = `https://maps.google.com/?q=${latitude},${longitude}`;

                const url3 = `https://www.google.com/maps/@${latitude},${longitude},15z`;

                window.open(url1, '_blank');
                return;
            }

            if (location) {
                const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location)}`;
                window.open(url, '_blank');
                return;
            }

            window.open('https://www.google.com/maps', '_blank');

        } catch (error) {
            console.error('Error with alternative directions:', error);
            window.open('https://www.google.com/maps', '_blank');
        }
    }

    const testCoordinates = () => {
        const { latitude, longitude } = eventData || {};

        if (latitude && longitude) {
        }
    }

    const handleChange = (selected: any) => {
        setSelectedOptions(selected)
    }

    return (
        <div className="sidebarGroups d-flex flex-column gap-4">
            <button
                onClick={testCoordinates}
                style={{
                    position: 'fixed',
                    bottom: '10px',
                    right: '10px',
                    zIndex: 1000,
                    background: 'red',
                    color: 'white',
                    padding: '5px',
                    fontSize: '10px'
                }}
            >
                Debug Coords
            </button>

            <div className="card">
                <div className="bg-cover card-header ht-150" style={{ backgroundImage: `url('/img/event-profile-background.jpg')` }}></div>
                <div className="card-body mt-n3 p-0">
                    <div className="avatarBox position-relative mb-4">
                        <div className="square--100 circle bg-transparents mx-auto p-2 z-2">
                            <Image
                                src='/img/event-organiser-2.jpg'
                                width={100}
                                height={100}
                                className="img-fluid circle"
                                alt="Avatar"
                            />
                        </div>
                        <div className="listingInfo text-center">
                            <p className="text-md text-muted mb-0">Added By</p>
                            <h6 className="mb-0">{eventData?.organizer || 'SOLUZIONE IT SERVICES'}</h6>
                        </div>
                    </div>
                    <div className="avatarInfo mb-2">
                        {personal.map((item: Personal, index: number) => {
                            const Icon = item.icon
                            return (
                                <div className="py-3 px-3 border-top" key={index}>
                                    <div className="infoFlexio d-flex align-items-center justify-content-start gap-2">
                                        <div className="square--40 rounded bg-light-primary">
                                            <Icon className="text-primary" />
                                        </div>
                                        <div className="infoDetails">
                                            <p className="text-muted lh-base mb-0">{item.title}</p>
                                            <p className="text-dark lh-base fw-medium fs-6 mb-0">
                                                {item.title === "Event Page" ? (
                                                    <a
                                                        href={item.desc.startsWith('http') ? item.desc : `https://${item.desc}`}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="text-decoration-none text-dark"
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
                            )
                        })}

                        <div className="py-3 px-3 border-top">
                            <div className="infoFlexio d-flex align-items-start gap-2">
                                <div className="square--40 rounded bg-light-primary d-flex align-items-center justify-content-center flex-shrink-0 mt-1">
                                    <BsGeoAlt className="text-primary" />
                                </div>
                                <div className="infoDetails flex-grow-1">
                                    <div className="d-flex flex-column">
                                        <div className="mb-2">
                                            <p className="text-muted lh-base mb-1">Event Location</p>
                                            <p className="text-dark lh-base fw-medium fs-6 mb-0">
                                                {eventData?.location || 'The Barrel Lounge, Bhopal, Madhya Pradesh'}
                                            </p>
                                            {/* {eventData?.latitude && eventData?.longitude && (
                                                <small className="text-muted">
                                                    Coordinates: {eventData.latitude.toFixed(4)}, {eventData.longitude.toFixed(4)}
                                                </small>
                                            )} */}
                                        </div>

                                        <div className="d-flex justify-content-end gap-2">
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

                        {/* Download App QR Code */}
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
                </div>
                <div className="card-footer bg-white border-top">
                    <div className="d-flex align-items-center justify-content-center gap-3">
                        {social.map((item: Social, index: number) => {
                            const Icon = item.icon
                            return (
                                <div className="flexSocial" key={index}>
                                    <Link href="#" className="square--40 circle border">
                                        <Icon className={item.style} />
                                    </Link>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>

            {/* Rest of your component remains the same */}
            <div className="card overflow-visible">
                <div className="card-header py-3">
                    <div className="headerFirst">
                        <h6>
                            <BsCalendar className="me-2" /> Book Event Ticket
                        </h6>
                    </div>
                </div>

            </div>

            <div className="card">
                <div className="card-header py-3 d-flex justify-content-between">
                    <h6>Event Schedule</h6>
                    <span className="badge badge-xs badge-success rounded-pill">Live</span>
                </div>
                <div className="card-body p-0">
                    {timeTable.map((item, index) => (
                        <div className="py-3 px-3 border-top" key={index}>
                            <div className="d-flex justify-content-between">
                                <p className="text-dark fw-medium mb-0">{item.day}</p>
                                <p className="text-dark fw-medium mb-0">{item.time}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}