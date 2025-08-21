// app/success/page.tsx (Next.js 13+ App Router)

"use client";

import Link from "next/link";
import { BsPatchCheckFill } from "react-icons/bs";
import { motion } from "framer-motion";

export default function SuccessPage() {
    return (
        <section
            className="bg-cover d-flex align-items-center justify-content-center min-vh-100"
            style={{
                backgroundColor: `#ffe8ee`,
                backgroundImage: `url('/img/auth-bg.png')`,
            }}
        >
            <div className="container">
                <div className="row align-items-center justify-content-center">
                    <div className="col-xl-5 col-lg-7 col-md-9">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="confirmsWrap"
                        >
                            <div className="confirmsbody mb-4">
                                <div className="card rounded-4 p-sm-5 p-4 shadow-lg border-0">
                                    <div className="card-body p-0 text-center">

                                        {/* Success Check Icon */}
                                        <motion.div
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            transition={{ type: "spring", stiffness: 150, damping: 10 }}
                                            className="checkBox mb-4"
                                        >
                                            <span className="check bg-success text-white rounded-circle d-inline-flex align-items-center justify-content-center p-4 shadow">
                                                <BsPatchCheckFill size={50} />
                                            </span>
                                        </motion.div>

                                        {/* Heading */}
                                        <div className="confirmsHeads mb-4">
                                            <h2 className="successTitle fw-bold text-dark">
                                                Congratulations!
                                            </h2>
                                            <p className="successSubtitle text-muted fs-6">
                                                Your <span className="fw-semibold text-dark">business/event</span> has been created successfully.
                                            </p>
                                        </div>

                                        {/* Info List */}
                                        <div className="confirmsInfo mb-4">
                                            <ul className="list-unstyled text-start">
                                                <li className="d-flex justify-content-between py-2 border-bottom">
                                                    <span className="headTitle">Status</span>
                                                    <span className="headCaps fw-semibold text-warning">
                                                        Pending Approval
                                                    </span>
                                                </li>
                                                <li className="d-flex justify-content-between py-2">
                                                    <span className="headTitle">Platform</span>
                                                    <span className="headCaps fw-semibold text-primary">
                                                        Chugcart
                                                    </span>
                                                </li>
                                            </ul>
                                        </div>

                                        {/* CTA Button */}
                                        <div className="d-flex justify-content-center"> <Link href="/login" className="btn btn-md btn-primary rounded-pill px-5 shadow" > Go to Login </Link> </div>

                                        {/* Extra Note */}
                                        <p className="mt-4 small text-muted">
                                            Log in now to <strong>track your progress</strong>, manage your business,
                                            and get discovered on <span className="fw-semibold">Chugcart</span>.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
