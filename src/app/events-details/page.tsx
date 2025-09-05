'use client';

import React, { Suspense, useEffect, useState } from 'react';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { BsMouse } from 'react-icons/bs';
import Image from 'next/image';
import { FaLocationDot } from 'react-icons/fa6';
import { BiBriefcase } from 'react-icons/bi';
import { BsSendCheck, BsX } from 'react-icons/bs';
import { FiArrowRight } from 'react-icons/fi';
import Pricings from '../components/event-list-details/events-ticket-pricing';
import FeatureNav from '../components/navbar/event-feature-nav';
import Products from '../components/event-list-details/events-highlights';
import Descriptions from '../components/event-list-details/events-description';
import Features from '../components/event-list-details/events-features';
import Galleries from '../components/event-list-details/events-gallery';
import Maps from '../components/event-list-details/events-locations';
import Reviews from '../components/event-list-details/events-review';
import List from '../components/event-list-details/similar-events-list';
import SingleSidebarOne from '../components/event-list-details/events-side-view1';
import FooterTop from '../components/footer-top';
import Footer from '../components/footer/footer';
import TextwithVideo from '../components/video-in-textbackground';
import BackToTop from '../components/back-to-top';
import NavbarLight from '../components/navbar/navbar-light';
import { getEventDetailsById } from '../services/endUser-services';

export default function EventDetailspage({ eventId }: { eventId: string }) {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <EventDetails id={eventId} />
        </Suspense>
    );
}

function EventDetails({ id }: { id: string }) {
    const router = useRouter();
    const searchParams = useSearchParams();
    // const eventId = searchParams.get('id');
    const eventId = id;
    const [eventData, setEventData] = useState<any>(null);

    useEffect(() => {
        if (!eventId) return;

        const fetchEventDetails = async () => {
            try {
                const data = await getEventDetailsById(eventId);
                setEventData(data);
            } catch (error) {
                console.error('Error fetching event details:', error);
            }
        };

        fetchEventDetails();
    }, [eventId]);

    if (!eventData) {
        return <div style={{ color: 'white', padding: '2rem' }}>Loading event details...</div>;
    }

    // Unified media component
    const MediaDisplay = () => {
        if (eventData.mediaType === 'video') {
            return (
                <video
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                    }}
                    src={eventData.media}
                    autoPlay
                    muted
                    loop
                    playsInline
                    disablePictureInPicture
                    controlsList="nodownload nofullscreen noremoteplayback"
                />
            );
        } else {
            return (
                <div
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        backgroundImage: `url(${eventData.media})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                    }}
                />
            );
        }
    };

    return (
        <>
            <NavbarLight />
            <div style={{
                position: 'relative',
                background: '#000',
                overflow: 'hidden'
            }}>
                {/* Hero Section with Dynamic Media */}
                <section style={{ position: 'relative', height: '95vh', minHeight: '800px', padding: 0, }}>
                    <MediaDisplay />
                    <div
                        style={{
                            position: 'absolute',
                            bottom: 0,
                            left: 0,
                            width: '100%',
                            height: '40%',
                            background:
                                'linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.7) 80%, #000 100%)',
                            zIndex: 1,
                            pointerEvents: 'none',
                        }}
                    />
                    <div
                        className="mousedrop"
                        style={{
                            position: 'absolute',
                            bottom: '85px',
                            left: '50%',
                            transform: 'translateX(-50%)',
                            zIndex: 3,
                        }}
                    >
                        <Link href="#mains" className="mousewheel center">
                            <BsMouse style={{ color: '#ffffff', fontSize: '2.5rem', opacity: 0.9 }} />
                        </Link>
                    </div>
                </section>

                {/* Content Section */}
                <section style={{
                    position: 'relative',
                    padding: '6rem 0 3rem',
                    marginTop: '-25vh',
                    background: '#000',
                    zIndex: 2,
                    boxShadow: '0 -20px 30px rgba(0,0,0,0.5)'
                }}>
                    <div style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '25vh',
                        background: 'linear-gradient(to bottom, transparent 0%, #000 100%)',
                        transform: 'translateY(-100%)',
                        pointerEvents: 'none'
                    }} />

                    <div style={{
                        position: 'relative',
                        width: '100%',
                        padding: '0 15px',
                        margin: '0 auto',
                        maxWidth: '1140px',
                        color: 'white',
                        zIndex: 3
                    }}>
                        <div style={{ padding: '0 1rem' }}>
                            <div style={{
                                display: 'flex',
                                flexWrap: 'wrap',
                                gap: '1.5rem',
                                marginTop: '1.5rem',
                                alignItems: 'center'
                            }}>
                                <div style={{
                                    flex: '1 1 45%',
                                    minWidth: '280px',
                                    height: '70vh',
                                    position: 'relative',
                                    overflow: 'hidden',
                                    borderRadius: '12px',
                                    backgroundColor: 'black'
                                }}>
                                    <TextwithVideo />
                                </div>
                                <div style={{
                                    flex: '1 1 45%',
                                    minWidth: '280px',
                                    padding: '2rem'
                                }}>
                                    <h3 style={{
                                        fontSize: '2.5rem', marginBottom: '1.5rem', fontWeight: 300, lineHeight: 1.2,
                                        color: '#fff', position: 'relative', display: 'inline-block'
                                    }}>
                                        <span style={{
                                            content: '',
                                            position: 'absolute',
                                            bottom: '-10px',
                                            left: 0,
                                            width: '60px',
                                            height: '3px',
                                        }} />
                                        {eventData.title}
                                    </h3>
                                    <p style={{
                                        fontSize: '1.1rem',
                                        lineHeight: '1.8',
                                        color: 'rgba(255,255,255,0.9)',
                                        marginBottom: '2rem'
                                    }}>
                                        {eventData.description}
                                    </p>
                                    <ul style={{
                                        listStyle: 'none',
                                        padding: 0,
                                        margin: '2rem 0'
                                    }}>
                                        {[
                                            'From exclusive DJ sets to high-energy dance floors',
                                            'Signature cocktails crafted by master mixologists',
                                            'VIP table service with bottle presentations',
                                            'Late-night culinary experiences'
                                        ].map((item, index) => (
                                            <li key={index} style={{
                                                padding: '0.5rem 0',
                                                position: 'relative',
                                                paddingLeft: '1.8rem'
                                            }}>
                                                <span style={{
                                                    position: 'absolute',
                                                    left: 0,
                                                    top: '0.8rem',
                                                    width: '8px',
                                                    height: '8px',
                                                    borderRadius: '50%',
                                                    background: 'linear-gradient(90deg, #C71F37, #a3152b)'
                                                }} />
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                    <button style={{
                                        padding: '12px 30px',
                                        background: 'linear-gradient(90deg, #C71F37, #a3152b)',
                                        color: '#ffff',
                                        border: 'none',
                                        borderRadius: '30px',
                                        fontWeight: 400,
                                        fontSize: '1rem',
                                        cursor: 'pointer',
                                        transition: 'all 0.3s ease',
                                        marginTop: '1rem',


                                    }}>
                                        Book Now
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
            <FeatureNav />
            <section className="gray-simple pt-4 pt-xl-5">
                <div data-bs-spy="scroll" data-bs-target="#scrollphyNav" data-bs-smooth-scroll="true" className="scrollspy-example" tabIndex={0}>
                    <div className="container">
                        <div className="row align-items-start gx-xl-5 g-4">
                            <div className="col-xl-8 col-lg-8 col-md-12 col-sm-12">
                                {/* <div id="pricing"> */}
                                    <Pricings ticketList={eventData?.getTicketLists || []} />
                                {/* </div> */}

                                {/* <div id="gallery"> */}
                                    <Galleries images={eventData?.galleryImages || []} />
                                {/* </div> */}

                                {/* <div id="highlights"> */}
                                    <Products />
                                {/* </div> */}

                                {/* <div id="feature"> */}
                                    <Features features={eventData?.features || []} />
                                {/* </div> */}

                                {/* <div id="map"> */}
                                    <Maps />
                                {/* </div> */}

                                {/* If you add reviews later */}
                                {/* <div id="review">
                                 <Reviews eventId={eventData?.id} />
                                </div> */}




                            </div>

                            <div className="col-xl-4 col-lg-4 col-md-12 col-sm-12">
                                <SingleSidebarOne />
                            </div>

                        </div>

                    </div>
                </div>
            </section>
            <FooterTop />
            <Footer />
            <BackToTop />
            <div className="modal modal-lg fade" id="messageModal" tabIndex={-1} aria-labelledby="messageModalLabel" aria-hidden="true">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header bg-light border-0 px-md-5 d-flex justify-content-between">
                            <h4 className="modal-title fw-medium" id="messageModalLabel">Send Message</h4>
                            <Link href="#" data-bs-dismiss="modal" aria-label="Close" className="square--40 circle bg-light-danger text-danger"><BsX className="bi bi-x" /></Link>
                        </div>
                        <div className="modal-body p-md-5">
                            <div className="messageForm">
                                <div className="form-group form-border">
                                    <textarea className="form-control" placeholder="Type your Message To Dan"></textarea>
                                </div>
                                <button type="button" className="btn btn-primary fw-medium px-md-5">Send message<FiArrowRight className="ms-2" /></button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
