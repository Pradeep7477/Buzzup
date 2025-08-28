"use client";

import React, { useEffect, useState } from 'react'
import { BiPaperPlane } from "react-icons/bi";
import endUserServices, { CreateUserActivityLog } from '../services/endUser-services';
import { generateSessionId } from '@/utils/activityLogger';

export default function FooterTop() {
    const [userDetails, setUserDetails] = useState<any>(null);
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState<{ type: "success" | "error" | "", text: string }>({ type: "", text: "" });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const storedDetails = localStorage.getItem('UserDetails');
        if (storedDetails) {
            setUserDetails(JSON.parse(storedDetails));
        }
    }, []);

    const handleSubscribe = async () => {
        if (!email) {
            setMessage({ type: "error", text: "Please enter a valid email address." });
            return;
        }
        try {
            setLoading(true);
            setMessage({ type: "", text: "" });

            const res = await endUserServices.subscribeEmail(email);

            if (res.isSuccessful) {
                setMessage({ type: "success", text: "Subscription successful. You will now receive updates from Chugcart." });
                setEmail("");
            } else {
                if (res.messageDetail?.message_code === "4449") {
                    setMessage({ type: "error", text: "This email is already subscribed to Chugcart updates." });
                } else {
                    setMessage({ type: "error", text: "Something went wrong. Please try again later." });
                }
            }
        } catch (error) {
            setMessage({ type: "error", text: "Unable to connect. Please try again later." });
        } finally {
            setLoading(false);
        }
    };

    return (
        <section
            className="bg-cover bg-primary-2 position-relative py-5"
            style={{ backgroundImage: `url('/img/brand-section.png')` }}
        >
            <div className="container">
                <div className="row align-items-center justify-content-between g-4">
                    <div className="col-xl-5 col-lg-5 col-md-5">
                        <div className="callsTitles">
                            <h4 className="text-white mb-0 lh-base">Stay Updated with Chugcart</h4>
                            <p className="text-white opacity-75 m-0">
                                Subscribe to receive the latest news, offers, and notifications directly in your inbox.
                            </p>
                        </div>
                    </div>

                    <div className="col-xl-5 col-lg-6 col-md-6">
                        <div className="subscribeForm">
                            <div className="inputGroup d-flex">
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="form-control border-0"
                                    placeholder="Your Email Here..."
                                />
                                <div>
                                        <button
                                            className="btn btn-whites"
                                            onClick={async () => {
                                                const activity = {
                                                    sessionId: generateSessionId(),
                                                    userId: userDetails?.id || "guest",
                                                    route: window.location.pathname,
                                                    activityType: "button_click",
                                                    activityDetails: { button: "Subscribe" },
                                                };

                                                try {
                                                    await CreateUserActivityLog(activity);
                                                    console.log("Activity logged successfully");
                                                } catch (err) {
                                                    console.error("Failed to log activity", err);
                                                }

                                                handleSubscribe(); // still submit your review
                                            }}


                                            disabled={loading}
                                        >
                                            {loading ? "Loading..." : <><BiPaperPlane className="me-2" style={{ width: '20px', height: '20px' }} /> Subscribe</>}
                                        </button>
                                </div>
                            </div>
                            {message.text && (
                                <div className="elementContent mt-3">
                                    <div
                                        className={`alert alert-${message.type === "success" ? "success" : "danger"} alert-dismissible fade show`}
                                        role="alert"
                                    >
                                        {message.text}
                                        <button
                                            type="button"
                                            className="btn-close"
                                            data-bs-dismiss="alert"
                                            aria-label="Close"
                                            onClick={() => setMessage({ type: "", text: "" })}
                                        ></button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
