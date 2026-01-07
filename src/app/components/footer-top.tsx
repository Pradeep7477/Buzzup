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
    const [emailError, setEmailError] = useState("");

    useEffect(() => {
        const storedDetails = localStorage.getItem('UserDetails');
        if (storedDetails) {
            setUserDetails(JSON.parse(storedDetails));
        }
    }, []);

    // Comprehensive email validation
    const validateEmail = (emailValue: string): boolean => {
        // Check if email is empty
        if (!emailValue.trim()) {
            setEmailError("Email address is required.");
            return false;
        }

        // Check minimum length
        if (emailValue.length < 5) {
            setEmailError("Email address is too short.");
            return false;
        }

        // Check maximum length (RFC 5321)
        if (emailValue.length > 254) {
            setEmailError("Email address is too long.");
            return false;
        }

        // Check for whitespace
        if (/\s/.test(emailValue)) {
            setEmailError("Email address cannot contain spaces.");
            return false;
        }

        // Comprehensive email regex pattern
        const emailRegex = /^[a-zA-Z0-9]([a-zA-Z0-9._-]*[a-zA-Z0-9])?@[a-zA-Z0-9]([a-zA-Z0-9-]*[a-zA-Z0-9])?(\.[a-zA-Z]{2,})+$/;

        if (!emailRegex.test(emailValue)) {
            setEmailError("Please enter a valid email address.");
            return false;
        }

        // Check for consecutive dots
        if (/\.\./.test(emailValue)) {
            setEmailError("Email address cannot contain consecutive dots.");
            return false;
        }

        // Check local part (before @) length
        const localPart = emailValue.split('@')[0];
        if (localPart.length > 64) {
            setEmailError("Email local part is too long.");
            return false;
        }

        // Check for valid characters in local part
        if (/[^a-zA-Z0-9._-]/.test(localPart)) {
            setEmailError("Email contains invalid characters.");
            return false;
        }

        // Check if starts or ends with dot
        if (localPart.startsWith('.') || localPart.endsWith('.')) {
            setEmailError("Email cannot start or end with a dot.");
            return false;
        }

        // Check domain part
        const domain = emailValue.split('@')[1];
        if (domain && domain.startsWith('-')) {
            setEmailError("Invalid domain name.");
            return false;
        }

        setEmailError("");
        return true;
    };

    const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setEmail(value);

        // Clear previous messages when user starts typing
        if (emailError) {
            setEmailError("");
        }
        if (message.text) {
            setMessage({ type: "", text: "" });
        }
    };

    const handleSubscribe = async () => {
        // Validate email before submitting
        if (!validateEmail(email)) {
            return;
        }

        try {
            setLoading(true);
            setMessage({ type: "", text: "" });

            let obj = {
                email: email
            }

            const res = await endUserServices.subscribeEmail(obj);

            if (res.isSuccessful) {
                setMessage({ type: "success", text: res.messageDetail?.message || "Subscribed successfully!" });
                setEmail("");
                setEmailError("");
            } else {
                if (res.messageDetail?.message_code === "4449") {
                    setMessage({ type: "error", text: "This email is already subscribed to BuzzUpp updates." });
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

    const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            handleSubscribe();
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
                            <h4 className="text-white mb-0 lh-base">Stay Updated with BuzzUpp</h4>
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
                                <div className="w-full flex justify-center">
                                    <button
                                        className="btn btn-whites inline-flex items-center whitespace-nowrap"
                                        style={{ whiteSpace: 'nowrap' }}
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

                                            handleSubscribe();
                                        }}
                                        disabled={loading}
                                    >
                                        {loading ? (
                                            "Loading..."
                                        ) : (
                                            <>
                                                <BiPaperPlane className="me-2" style={{ width: "20px", height: "20px" }} />
                                                Join Now
                                            </>
                                        )}
                                    </button>
                                </div>


                            </div>
                            {emailError && (
                                <div className="mt-2">
                                    <small className="text-white">{emailError}</small>
                                </div>
                            )}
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
