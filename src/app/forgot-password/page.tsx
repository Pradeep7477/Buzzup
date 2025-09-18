"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import authServices from "../services/auth-services"; // your service file
import SweetAlertService from "../services/SweetAlertService";

export default function ForgotPassword() {
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
        const response = await authServices.ForgotPassword({ email });

        if (response?.isSuccessful) {
            SweetAlertService.success({
                message: response?.messageDetail?.message || "Password reset link has been sent to your email."
            });
        } else {
            SweetAlertService.failed({
                message: response?.messageDetail?.message || "Password reset failed. Please try again.",
                data: response
            });
        }
    } catch (error: any) {
        const apiMessage =
            error?.response?.data?.messageDetail?.message ||
            error?.response?.data?.message ||
            "Something went wrong!";

        SweetAlertService.failed({
            message: apiMessage,
            data: error?.response?.data
        });
    } finally {
        setLoading(false);
    }
};


    return (
        <section
            style={{
                backgroundImage: `url('/img/auth-bg.png')`,
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
                backgroundColor: "#ffe8ee",
                backgroundSize: "cover",
                height: "100vh",
            }}
        >
            <div className="container">
                <div className="row align-items-center justify-content-center">
                    <div className="col-xl-5 col-lg-7 col-md-9">
                        <div className="authWrap">
                            <div className="authhead">
                                <div className="text-center mb-4">
                                    <Link href="/">
                                        <Image
                                            className="img-fluid"
                                            src="/img/icon.png"
                                            width={0}
                                            height={0}
                                            sizes="100vw"
                                            style={{ width: "55px", height: "auto" }}
                                            alt="logo"
                                        />
                                    </Link>
                                </div>
                            </div>
                            <div className="authbody d-black mb-4">
                                <div className="card rounded-4 p-sm-5 p-4">
                                    <div className="card-body p-0">
                                        <div className="text-center">
                                            <h1 className="mb-2 fs-2">Forgot Password?</h1>
                                            <p className="mb-0">
                                                Enter the email address associated with your account.
                                            </p>
                                        </div>
                                        <form className="mt-4 text-start" onSubmit={handleSubmit}>
                                            <div className="form py-4">
                                                <div className="form-group form-border">
                                                    <label className="form-label">
                                                        Enter email or user
                                                    </label>
                                                    <input
                                                        type="email"
                                                        className="form-control"
                                                        placeholder="name@example.com"
                                                        value={email}
                                                        onChange={(e) => setEmail(e.target.value)}
                                                        required
                                                    />
                                                </div>

                                                <div className="form-group">
                                                    <button
                                                        type="submit"
                                                        className="btn btn-primary full-width fw-medium"
                                                        disabled={loading}
                                                    >
                                                        {loading ? "Sending..." : "Reset Password"}
                                                    </button>
                                                </div>

                                            </div>
                                        </form>
                                    </div>
                                </div>
                            </div>
                            <div className="authfooter">
                                <div className="text-center">
                                    <p className="text-dark mb-0">
                                        Back to
                                        <Link
                                            href="/login"
                                            className="fw-medium text-primary ms-1"
                                        >
                                            Sign In
                                        </Link>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
