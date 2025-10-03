import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { BsCheckCircle, BsCardText, BsBell, BsCalendarCheck, BsStars, BsSearch } from 'react-icons/bs';

export default function JoinBuzzUpp() {
    const features = [
        {
            icon: BsCardText,
            title: 'Business Profile Page',
            desc: 'A dedicated web page showcasing digital menu, photos, specialties, and other info.'
        },
        {
            icon: BsBell,
            title: 'Updates & Announcements',
            desc: 'Inform customers of new arrivals, seasonal menus, or closure notices with subscribe/notify options.'
        },
        {
            icon: BsCalendarCheck,
            title: 'Event Listings',
            desc: 'Promote tastings, live music, parties, special nights, and recurring events.'
        },
        {
            icon: BsStars,
            title: 'Offers & Discounts',
            desc: 'Post happy hours, coupons, limited-time promotions, or member deals.'
        },
        {
            icon: BsCheckCircle,
            title: 'Bookings & Reservations',
            desc: 'Allow users to reserve seats, tables, or event slots directly from BuzzUpp.'
        },
        {
            icon: BsSearch,
            title: 'Highlight Specialties & Search Visibility',
            desc: 'Showcase signature cocktails, rare wines, seasonal craft beers and get discovered by nearby users.'
        }
    ];

    return (
        <section className="py-5 bg-light">
            <div className="container">
                <div className="row align-items-center justify-content-between g-4">

                    <div className="col-xl-5 col-lg-5 col-md-6">
                        <Image
                            src="/img/app.svg"
                            width={0}
                            height={0}
                            sizes="100vw"
                            style={{ width: '100%', height: '100%' }}
                            className="img-fluid"
                            alt="BuzzUpp App"
                        />
                    </div>

                    <div className="col-xl-6 col-lg-6 col-md-6">
                        <div className="workingCaption">

                            <div className="workingDescribe mb-4">
                                <h3 className="fw-semibold lh-base">
                                    Join the <span className="text-primary">BuzzUpp Community</span>
                                </h3>
                                <p className="lead">Are you a seller or event organizer? Put your bar, pub, store, or event in the spotlight and reach more customers.</p>
                            </div>

                            <div className="availableFeatures mb-4">
                                <div className="row g-3">
                                    {features.map((feature, idx) => {
                                        const Icon = feature.icon;
                                        return (
                                            <div className="col-xl-6 col-lg-6 col-md-12 col-sm-6" key={idx}>
                                                <div className="d-flex align-items-start gap-2">
                                                    <span className="square--25 circle bg-light-primary text-primary fs-5 d-flex align-items-center justify-content-center shadow-sm">
                                                        <Icon />
                                                    </span>
                                                    <div>
                                                        <h6 className="fw-semibold mb-1">{feature.title}</h6>
                                                        <p className="text-muted m-0 fs-7">{feature.desc}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        )
                                    })}
                                </div>
                            </div>
                            <div className="mt-4 d-flex flex-wrap gap-3">
                                <button className="btn btn-primary fw-medium px-4 py-2 shadow-sm">Get Started</button>
                                <Link href="#" className="btn btn-outline-primary fw-medium px-4 py-2">Learn More</Link>
                            </div>

                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}
