'use client'

import React, { useEffect, useState } from 'react';
import NavbarLight from '@/app/components/navbar/navbar-light';
import FooterTop from '@/app/components/footer-top';
import Footer from '@/app/components/footer/footer';
import BackToTop from '@/app/components/back-to-top';
import FeatureNav from '@/app/components/navbar/feature-nav';
import Pricings from '@/app/components/event-list-details/events-ticket-pricing';
import Products from '@/app/components/event-list-details/events-highlights';
import Features from '@/app/components/event-list-details/events-features';
import Galleries from '@/app/components/event-list-details/events-gallery';
import Maps from '@/app/components/event-list-details/events-locations';
import Reviews from '@/app/components/event-list-details/events-review';
import List from '@/app/components/event-list-details/similar-events-list';
import SingleSidebarOne from '@/app/components/event-list-details/events-side-view1';
import { BsMouse } from 'react-icons/bs';
import Link from 'next/link';
import { getEventDetailsById } from '@/app/services/endUser-services'; // ✅ your API function

export default function EventDetails() {
    const eventId = '688200dd7717c1048140f59d'; // ✅ hardcoded ID
    const [eventData, setEventData] = useState<any>(null);

    useEffect(() => {
        const fetchData = async () => {
            const data = await getEventDetailsById(eventId);
            setEventData(data);
        };
        fetchData();
    }, []);

    if (!eventData) {
        return <div style={{ padding: '100px', color: '#fff' }}>Loading event details...</div>;
    }

    return (
        <>
            <NavbarLight />

            <section
                className="bg-cover position-relative ht-500 py-0"
                style={{ backgroundImage: `url(${eventData.media})` }}
                data-overlay="4"
            >
                <div className="container h-100">
                    <div className="row align-items-start">
                        <div className="col-xl-12 col-lg-12 col-md-12 col-12">
                            <div className="mainlistingInfo text-white">
                                <h1>{eventData.title}</h1>
                                <p>{eventData.location}</p>
                                <p>{eventData.description}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <FeatureNav />
            <section className="gray-simple pt-4 pt-xl-5">
                <div className="container">
                    <div className="row align-items-start gx-xl-5 g-4">
                        <div className="col-xl-8 col-lg-8 col-md-12 col-sm-12">
                            <Pricings ticketList={eventData?.getTicketLists || []} />
                            <Galleries images={eventData?.galleryImages || []} />
                            <Products />
                            <Features features={eventData?.features || []} />
                            <List categoryId={eventData?.category} />
                            {/* <Features /> */}

                            {/* <Galleries /> */}
                            <Maps />
                            {/* <Reviews /> */}
                            {/* <List /> */}
                        </div>
                        <div className="col-xl-4 col-lg-4 col-md-12 col-sm-12">
                            <SingleSidebarOne />

                        </div>
                    </div>
                </div>
            </section>

            <FooterTop />
            <Footer />
            <BackToTop />
        </>
    );
}
