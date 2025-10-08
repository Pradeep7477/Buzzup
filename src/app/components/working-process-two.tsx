import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
    BsPhone,
    BsPlayFill,
    BsMegaphone,
    BsCalendarEvent,
    BsPercent,
    BsSearch,
} from 'react-icons/bs'
import {
    FaRegAddressCard,
    FaRegStar,
    FaGlassCheers,
    FaConciergeBell,
} from 'react-icons/fa'

export default function WorkingProcessTwo() {
    return (
        <section className="pt-0 bg-light">
            <div className="container py-5">
                <div className="row align-items-center justify-content-between g-5">

                    {/* Left Image */}
                    <div className="col-xl-5 col-lg-5 col-md-6 text-center">
                        <Image
                            src="/img/app.svg"
                            width={0}
                            height={0}
                            sizes="100vw"
                            style={{ width: '100%', height: '100%' }}
                            className="img-fluid"
                            alt="BuzzUpp Seller or Event Organizer"
                        />
                    </div>

                    {/* Right Content */}
                    <div className="col-xl-6 col-lg-6 col-md-6">
                        <div className="workingCaption">

                            {/* Heading and Description */}
                            <div className="secHeading-wrap mb-4 text-center text-md-start">
                                <h3 className="fw-bold lh-base mb-3 text-dark">
                                    Are You a Seller or
                                    <span className="text-primary"> Event Organizer?</span>
                                </h3>
                                <p className="text-muted fs-6">
                                    Join <strong>BuzzUp</strong> and put your bar, pub, liquor store, or event
                                    in the spotlight — reaching out to locals while attracting new customers
                                    with regular return visits.
                                </p>
                            </div>

                            {/* Features List */}
                            <div className="availableFeatures mb-5">
                                <div className="row g-3">

                                    {/* Business Profile */}
                                    <div className="col-md-6">
                                        <div className="d-flex align-items-start gap-3 p-2 rounded bg-white shadow-sm hover-shadow-sm transition">
                                            <span className="square--35 circle  text-primary d-flex align-items-center justify-content-center fs-5">
                                                <FaRegAddressCard />
                                            </span>
                                            <span className="text-dark small">
                                                <strong>Business Profile Page:</strong> Showcase your digital menu,
                                                photos, specialties, and more.
                                            </span>
                                        </div>
                                    </div>

                                    {/* Updates & Announcements */}
                                    <div className="col-md-6">
                                        <div className="d-flex align-items-start gap-3 p-2 rounded bg-white shadow-sm hover-shadow-sm transition">
                                            <span className="square--35 circle  text-info d-flex align-items-center justify-content-center fs-5">
                                                <BsMegaphone />
                                            </span>
                                            <span className="text-dark small">
                                                <strong>Updates & Announcements:</strong> Notify customers of
                                                new arrivals or seasonal menus.
                                            </span>
                                        </div>
                                    </div>

                                    <div className="col-md-6">
                                        <div className="d-flex align-items-start gap-3 p-2 rounded bg-white shadow-sm hover-shadow-sm transition">
                                            <span className="square--35 circle  text-warning d-flex align-items-center justify-content-center fs-5">
                                                <BsCalendarEvent />
                                            </span>
                                            <span className="text-dark small">
                                                <strong>Event Listings:</strong> Promote tastings, live music, parties,
                                                and more.
                                            </span>
                                        </div>
                                    </div>

                                    <div className="col-md-6">
                                        <div className="d-flex align-items-start gap-3 p-2 rounded bg-white shadow-sm hover-shadow-sm transition">
                                            <span className="square--35 circle  text-success d-flex align-items-center justify-content-center fs-5">
                                                <BsPercent />
                                            </span>
                                            <span className="text-dark small">
                                                <strong>Offers & Discounts:</strong> Share happy hours, coupons, and
                                                exclusive member deals.
                                            </span>
                                        </div>
                                    </div>

                                    {/* <div className="col-md-6">
                                        <div className="d-flex align-items-start gap-3 p-2 rounded bg-white shadow-sm hover-shadow-sm transition">
                                            <span className="square--35 circle text-danger d-flex align-items-center justify-content-center fs-5">
                                                <FaConciergeBell />
                                            </span>
                                            <span className="text-dark small">
                                                <strong>Bookings & Reservations:</strong> Let customers reserve seats
                                                or tables directly.
                                            </span>
                                        </div>
                                    </div> */}

                                    <div className="col-md-6">
                                        <div className="d-flex align-items-start gap-3 p-2 rounded bg-white shadow-sm hover-shadow-sm transition">
                                            <span className="square--35 circle  text-secondary d-flex align-items-center justify-content-center fs-5">
                                                <FaGlassCheers />
                                            </span>
                                            <span className="text-dark small">
                                                <strong>Highlight Specialties:</strong> Feature your cocktails, craft
                                                beers, or signature drinks.
                                            </span>
                                        </div>
                                    </div>

                                    <div className="col-md-6">
                                        <div className="d-flex align-items-start gap-3 p-2 rounded bg-white shadow-sm hover-shadow-sm transition">
                                            <span className="square--35 circle text-dark d-flex align-items-center justify-content-center fs-5">
                                                <BsSearch />
                                            </span>
                                            <span className="text-dark small">
                                                <strong>Search Visibility:</strong> Get discovered by nearby users
                                                looking for pubs, stores, or events.
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="d-flex flex-column flex-md-row align-items-center text-center text-md-start gap-3">
                                <Link href="/new-business-register" className="topLink">
                                    <button
                                        type="button"
                                        className="btn btn-light-primary rounded-pill fw-medium px-5"
                                    >
                                        Get Started
                                    </button>
                                </Link>


                                <Link
                                    href="#"
                                    className="d-inline-flex align-items-center justify-content-center gap-2 text-primary fw-semibold"
                                >
                                    <span className="square--45 circle bg-light-primary text-primary d-flex align-items-center justify-content-center shadow-sm">
                                        <BsPlayFill className="fs-5" />
                                    </span>
                                    <span>See how BuzzUpp works online</span>
                                </Link>
                            </div>


                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}
