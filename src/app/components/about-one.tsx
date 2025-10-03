import Image from 'next/image'
import React from 'react'
import { BsBuildings, BsCalendarEvent, BsStars, BsGift, BsPhone } from "react-icons/bs";

export default function AboutOne() {
    return (
        <div className="container">
            <div className="row align-items-center justify-content-between g-4">

                <div className="col-xl-5 col-lg-6 col-md-5">
                    <div className="featuresImage">
                        <Image src="/img/search-engine-isometric.svg" width={0} height={0} sizes='100vw' style={{ width: '100%', height: '100%' }} className="img-fluid" alt="Features Image" />
                    </div>
                </div>

                <div className="col-xl-5 col-lg-6 col-md-6">
                    <div className="featuresCaption">
                        {/* Section Title */}
                        <div className="fstsTitle mb-4">
                            <h3 className="fw-semibold lh-base text-dark">
                                Why <span className="text-primary">BuzzUpp?</span>
                            </h3>
                            <p className="text-muted">Because good nights start with smart choices.</p>
                        </div>

                        <div className="fstsFeatures mb-4">
                            <div className="d-flex flex-column gap-4">

                                <div className="d-flex align-items-start gap-3">
                                    <div className="fstlsIcons bg-light p-3 rounded-circle shadow-sm">
                                        <BsBuildings className="text-primary fs-3" />
                                    </div>
                                    <div className="fstlsPara">
                                        <h5 className="fw-semibold mb-1">Discover Verified Venues</h5>
                                        <p className="text-muted m-0">We ensure your fun remains uninterrupted with verified listings.</p>
                                    </div>
                                </div>

                                <div className="d-flex align-items-start gap-3">
                                    <div className="fstlsIcons bg-light p-3 rounded-circle shadow-sm">
                                        <BsCalendarEvent className="text-primary fs-3" />
                                    </div>
                                    <div className="fstlsPara">
                                        <h5 className="fw-semibold mb-1">Stay Updated with Live Events</h5>
                                        <p className="text-muted m-0">Never miss your favorites with BuzzUpp.</p>
                                    </div>
                                </div>

                                <div className="d-flex align-items-start gap-3">
                                    <div className="fstlsIcons bg-light p-3 rounded-circle shadow-sm">
                                        <BsStars className="text-primary fs-3" />
                                    </div>
                                    <div className="fstlsPara">
                                        <h5 className="fw-semibold mb-1">Find Nightlife Experiences</h5>
                                        <p className="text-muted m-0">Party plans you’ll love to experience nearby.</p>
                                    </div>
                                </div>

                                <div className="d-flex align-items-start gap-3">
                                    <div className="fstlsIcons bg-light p-3 rounded-circle shadow-sm">
                                        <BsGift className="text-primary fs-3" />
                                    </div>
                                    <div className="fstlsPara">
                                        <h5 className="fw-semibold mb-1">Unlock Exclusive Offers & Deals</h5>
                                        <p className="text-muted m-0">Enjoy happy hours, coupons, and member-only discounts.</p>
                                    </div>
                                </div>

                                <div className="d-flex align-items-start gap-3">
                                    <div className="fstlsIcons bg-light p-3 rounded-circle shadow-sm">
                                        <BsPhone className="text-primary fs-3" />
                                    </div>
                                    <div className="fstlsPara">
                                        <h5 className="fw-semibold mb-1">Book with Ease</h5>
                                        <p className="text-muted m-0">Reserve tables or passes in just one tap.</p>
                                    </div>
                                </div>

                            </div>
                        </div>

                        {/* <div className="fstsButton">
                            <button className="btn btn-primary rounded-pill fw-medium px-4 py-2 shadow-sm" type="button">
                                Reserve your Seat
                            </button>
                        </div> */}
                    </div>
                </div>

            </div>
        </div>
    )
}
