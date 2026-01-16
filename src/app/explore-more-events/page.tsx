'use client'
import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { BsCalendar2, BsCashStack, BsClock, BsGeoAlt, BsTag } from 'react-icons/bs'
import { IconType } from 'react-icons'
import formatSlug from '@/lib/format-slug'
import endUserServices from '../services/endUser-services'
import NavbarLight from '../components/navbar/navbar-light'
import FooterTop from '../components/footer-top'
import Footer from '../components/footer-light'
import BackToTop from '../components/back-to-top'
import NavbarDark from '../components/navbar/navbar-dark'

interface ApiEvent {
    id: string;
    title: string;
    description: string;
    location: string;
    organizer: string;
    time: string;
    date: string;
    media: string;
    mediaType: string;
    getTicketLists: { image: string; title: string; tag: string; price: string }[];
    isFeatured?: boolean; // Add this line
}

interface EventCard {
    id: string;
    type: string;
    image?: string;
    date?: string;
    tag: string;
    tagIcon: IconType;
    iconStyle: string;
    title: string;
    time: string;
    description?: string;
    location?: string;
    ticketsLabel?: string;
    price?: string;
    actionText?: string;
    isFeatured?: boolean;
}

export default function EventOne() {
    const [events, setEvents] = useState<ApiEvent[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchEvents = async () => {
            try {
                const lat = localStorage.getItem("Currentlatitude");
                const lng = localStorage.getItem("Currentlongitude");

                const payload = lat && lng
                    ? { latitude: parseFloat(lat), longitude: parseFloat(lng) }
                    : { latitude: 23.15, longitude: 77.3 };

                const response = await endUserServices.moreEventListNearMe(payload);

                if (response?.data && Array.isArray(response.data)) {
                    setEvents(response.data);
                } else {
                    setError("No events found");
                }
            } catch (err) {
                console.error("API Error:", err);
                setError("Failed to fetch events");
            } finally {
                setLoading(false);
            }
        };

        fetchEvents();
    }, []);

    // 🔹 Transform API data → UI cards
    const transformEvents = (): EventCard[] => {
        return events.map(event => {
            const firstTicket = event.getTicketLists?.[0]; // show first ticket if available

            return {
                id: event.id,
                type: event.mediaType === 'video' ? 'video' : 'image',
                image: event.media || '/images/event-placeholder.jpg',
                date: new Date(event.date).toLocaleDateString("en-US", {
                    day: "numeric",
                    month: "short",
                    year: "numeric"
                }),
                tag: event.organizer || "Event",
                tagIcon: BsTag,
                iconStyle: 'text-primary',
                title: event.title,
                time: event.time,
                description: event.description,
                location: event.location,
                ticketsLabel: firstTicket ? firstTicket.title : "Free Entry",
                price: firstTicket ? `₹${firstTicket.price}` : "Free",
                actionText: 'View Details',
                isFeatured: event.isFeatured || false // Add this line
            };
        });
    };

    const eventCards = transformEvents();

    const getUrl = (name: string) => {
        return '/events-details/' + formatSlug(name);
    };

    if (loading) return <p className="text-center mt-5">Loading events...</p>;
    if (error) return <p className="text-center text-danger mt-5">{error}</p>;

    return (
        <>
            <NavbarDark />
            <section className="bg-light">
                <div className="container">
                    <div className="row align-items-center justify-content-center">
                        <div className="col-xl-7 col-lg-8 col-md-11 col-sm-12">
                            <div className="secHeading-wrap text-center">
                                <h3 className="sectionHeading">
                                    Upcoming <span className="text-primary">Events</span>
                                </h3>
                                {/* <p>Browse our upcoming events and join soon.</p> */}
                            </div>
                        </div>
                    </div>

                    {/* Cards */}
                    <div className="row align-items-stretch justify-content-center g-4">
                        {eventCards.map((item: EventCard) => {
                            const Icon = item.tagIcon;
                            return (
                                <div className="col-xl-4 col-lg-4 col-md-6 d-flex" key={item.id}>
                                    <div className="eventCard h-100 d-flex flex-column w-100">
                                        <Link href={getUrl(item.title)} className="d-flex flex-column h-100">
                                            {/* Thumbnail */}
                                            <div className="eventThumbs position-relative">
                                                <div className="eventcats position-absolute top-0 end-0 mt-3 me-3">
                                                    <div className="rounded bg-dark text-center py-2 px-4">
                                                        <h6 className="text-light text-md opacity-75 m-0">{item.date}</h6>
                                                    </div>
                                                </div>
                                                <figure className="m-0" style={{ aspectRatio: '16/9', overflow: 'hidden' }}>
                                                    {item.type === "image" ? (
                                                        <Image
                                                            src={item.image || '/images/event-placeholder.jpg'}
                                                            width={1280}
                                                            height={720}
                                                            sizes="100vw"
                                                            className="w-100 h-100 rounded-top object-cover"
                                                            style={{ objectFit: 'cover' }}
                                                            alt={item.title}
                                                        />
                                                    ) : (
                                                        <video
                                                            src={item.image}
                                                            className="w-100 h-100 rounded-top"
                                                            autoPlay
                                                            muted
                                                            loop
                                                            playsInline
                                                            disablePictureInPicture
                                                            controlsList="nodownload nofullscreen noremoteplayback"
                                                            style={{ objectFit: 'cover' }}
                                                        />
                                                    )}
                                                    
                                                    {/* Show featured tag only if isFeatured is true */}
                                                    {item.isFeatured && (
                                                        <div className="eventcats position-absolute bottom-0 start-0 mb-3 ms-3">
                                                            <span className={`d-flex align-items-center ${item.iconStyle}`}>
                                                                <Icon className="me-1" />Featured
                                                            </span>
                                                        </div>
                                                    )}

                                                </figure>
                                            </div>

                                            {/* Captions */}
                                            <div className="eventCaptions p-3 bg-light rounded-bottom border-top shadow-sm d-flex flex-column flex-grow-1">
                                                <h6 className="fw-bold text-dark mb-1 fs-6">{item.title}</h6>

                                                {/* {item.date && (
                                                    <p className="text-muted d-flex align-items-center mb-1 small">
                                                        <BsCalendar2 className="text-danger me-2" />
                                                        <span>{item.date}</span>
                                                    </p>
                                                )} */}

                                                {item.time && (
                                                    <p className="text-muted d-flex align-items-center mb-1 small">
                                                        <BsClock className="text-danger me-2" />
                                                        <span>{item.time}</span>
                                                    </p>
                                                )}

                                                {item.location && (
                                                    <p className="text-muted d-flex align-items-center mb-1 small">
                                                        <BsGeoAlt className="me-2 text-danger" />
                                                        <span>{item.location}</span>
                                                    </p>
                                                )}

                                                <p className="text-muted small flex-grow-1">{item.description}</p>

                                                {item.ticketsLabel && (
                                                    <p className="text-muted d-flex align-items-center mb-1 small">
                                                        🎟️ <span className="ms-2">{item.ticketsLabel}</span>
                                                    </p>
                                                )}

                                                {/* Footer pushed to bottom */}
                                                <div className="card-footer d-flex justify-content-between align-items-center py-3 mt-auto">
                                                    <div className="text-primary fw-medium text-xl d-flex align-items-center">
                                                        <BsCashStack className="me-2" /> {item.price}
                                                    </div>
                                                    <div className="text-muted text-md d-flex align-items-center">
                                                        <button className="btn btn-sm btn-primary mt-2 w-100">
                                                            {item.actionText}
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </Link>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            <FooterTop />
            <Footer />
            <BackToTop />
        </>
    );
}