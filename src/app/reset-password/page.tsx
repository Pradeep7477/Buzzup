'use client'
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { VerifyResetPassword } from "@/app/services/auth-services"; // adjust import path
import Swal from "sweetalert2"; // for alerts (optional)
import SweetAlertService from "../services/SweetAlertService";

export default function ResetPassword() {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const searchParams = useSearchParams();
    const router = useRouter();

    // ✅ resetPasswordId from query param (reset link in email usually looks like: /reset-password?resetPasswordId=xxxx)
    const resetPasswordId = searchParams.get("resetPasswordId");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!newPassword || !confirmPassword) {
            Swal.fire("Error", "Please fill in both fields", "error");
            return;
        }

        if (newPassword !== confirmPassword) {
            Swal.fire("Error", "Passwords do not match", "error");

            SweetAlertService.error( "Passwords do not match");
            return;
        }

        try {
            const payload = {
                resetPasswordId,
                resetPassword: newPassword,
            };

            const response = await VerifyResetPassword(payload);

            SweetAlertService.success({ message: response?.messageDetails?.message || "Password reset successful" });

            router.push("/login"); // redirect to login
        } catch (error: any) {
            const apiMessage =
                error?.response?.data?.messageDetail?.message ||
                error?.response?.data?.message ||
                "Something went wrong!";

            SweetAlertService.failed({
                message: apiMessage,
                data: error?.response?.data
            });
        }
    };

    return (
        <section
            style={{
                backgroundImage: `url('/img/auth-bg.png')`,
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
                backgroundColor: "#f9f9ff",
                backgroundSize: "cover",
                minHeight: "100vh",
                display: "flex",
                alignItems: "center",
            }}
        >
            <div className="container">
                <div className="row align-items-center justify-content-center">
                    <div className="col-xl-5 col-lg-7 col-md-9">
                        <div
                            className="authWrap shadow-lg rounded-4 bg-white"
                            style={{ padding: "2rem 2rem 1.5rem" }}
                        >
                            {/* Logo */}
                            <div className="text-center mb-4">
                                <Link href="/">
                                    <Image
                                        className="img-fluid"
                                        src="/img/icon.png"
                                        width={55}
                                        height={55}
                                        alt="logo"
                                        priority
                                    />
                                </Link>
                            </div>

                            {/* Title */}
                            <div className="text-center mb-4">
                                <h2 className="fw-bold text-dark mb-2">Reset Password</h2>
                                <p className="text-muted small">
                                    Enter your new password below and confirm it.
                                </p>
                            </div>

                            {/* Form */}
                            <form className="mt-3" onSubmit={handleSubmit}>
                                {/* New Password */}
                                <div className="mb-4 position-relative">
                                    <label className="form-label fw-semibold">New Password</label>
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        className="form-control form-control-lg rounded-3 border-black"
                                        placeholder="Enter new password"
                                        value={newPassword}
                                        onChange={(e) => setNewPassword(e.target.value)}
                                    />
                                    <span
                                        className="position-absolute"
                                        style={{
                                            right: "15px",
                                            top: "50%",
                                            transform: "translateY(-20%)",
                                            cursor: "pointer",
                                            fontSize: "14px",
                                        }}
                                        onClick={() => setShowPassword(!showPassword)}
                                    >
                                        {showPassword ? "🙈" : "👁️"}
                                    </span>
                                </div>

                                {/* Confirm Password */}
                                <div className="mb-4 position-relative">
                                    <label className="form-label fw-semibold">Confirm Password</label>
                                    <input
                                        type={showConfirmPassword ? "text" : "password"}
                                        className="form-control form-control-lg rounded-3 border-dark"
                                        placeholder="Confirm new password"
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                    />
                                    <span
                                        className="position-absolute"
                                        style={{
                                            right: "15px",
                                            top: "50%",
                                            transform: "translateY(-20%)",
                                            cursor: "pointer",
                                            fontSize: "14px",
                                        }}
                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    >
                                        {showConfirmPassword ? "🙈" : "👁️"}
                                    </span>
                                </div>

                                <button
                                    type="submit"
                                    className="btn btn-primary w-100 py-2 fw-semibold rounded-3"
                                >
                                    Reset Password
                                </button>
                            </form>

                            {/* Back to login */}
                            <div className="text-center mt-4">
                                <p className="text-dark mb-0">
                                    Back to{" "}
                                    <Link
                                        href="/login"
                                        className="fw-semibold text-primary text-decoration-none"
                                    >
                                        Sign In
                                    </Link>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
