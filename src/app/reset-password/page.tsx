'use client'
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { VerifyResetPassword } from "@/app/services/auth-services";
import SweetAlertService from "../services/SweetAlertService";

export default function ResetPassword() {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [errors, setErrors] = useState<{ newPassword?: string; confirmPassword?: string }>({});

    const searchParams = useSearchParams();
    const router = useRouter();

    const resetPasswordId = searchParams.get("resetPasswordId");

    // ✅ Validate individual field
    const validateField = (name: string, value: string) => {
        let error = "";

        if (name === "newPassword") {
            if (!value.trim()) error = "New password is required.";
            else if (value.length < 6) error = "Password must be at least 6 characters.";
        }

        if (name === "confirmPassword") {
            if (!value.trim()) error = "Please confirm your password.";
            else if (value !== newPassword) error = "Passwords do not match.";
        }

        setErrors((prev) => ({ ...prev, [name]: error }));
        return error;
    };

    // ✅ Full form validation before submit
    const validateForm = () => {
        const newPasswordError = validateField("newPassword", newPassword);
        const confirmPasswordError = validateField("confirmPassword", confirmPassword);

        return !newPasswordError && !confirmPasswordError;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validateForm()) return; // ❌ stop submit if invalid

        try {
            const payload = { resetPasswordId, resetPassword: newPassword };
            const response = await VerifyResetPassword(payload);

            if (response?.isSuccessful) {
                SweetAlertService.success({
                    message: response?.messageDetail?.message || "Password reset successful",
                });
                router.push("/login");
            } else {
                SweetAlertService.failed({
                    message: response?.messageDetail?.message || "Password reset failed. Please try again.",
                    data: response,
                });
            }
        } catch (error: any) {
            const apiMessage =
                error?.response?.data?.messageDetail?.message ||
                error?.response?.data?.message ||
                "Something went wrong!";

            SweetAlertService.failed({ message: apiMessage, data: error?.response?.data });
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
                                        className={`form-control form-control-lg rounded-3 border-${errors.newPassword ? "danger" : "black"}`}
                                        placeholder="Enter new password"
                                        value={newPassword}
                                        onChange={(e) => {
                                            setNewPassword(e.target.value);
                                            validateField("newPassword", e.target.value);
                                        }}
                                        onBlur={() => validateField("newPassword", newPassword)}
                                    />
                                    {errors.newPassword && <div className="text-danger small mt-1">{errors.newPassword}</div>}

                                    <span
                                        className="position-absolute"
                                        style={{ right: "15px", top: "50%", transform: "translateY(-20%)", cursor: "pointer" }}
                                        onClick={() => setShowPassword(!showPassword)}
                                    >
                                        {showPassword ? "🙈" : "👁️"}
                                    </span>
                                    {/* {errors.newPassword && <div className="text-danger small mt-1">{errors.newPassword}</div>} */}
                                </div>


                                {/* Confirm Password */}
                                <div className="mb-4 position-relative">
                                    <label className="form-label fw-semibold">Confirm Password</label>
                                    <input
                                        type={showConfirmPassword ? "text" : "password"}
                                        className={`form-control form-control-lg rounded-3 border-${errors.confirmPassword ? "danger" : "dark"}`}
                                        placeholder="Confirm new password"
                                        value={confirmPassword}
                                        onChange={(e) => {
                                            setConfirmPassword(e.target.value);
                                            validateField("confirmPassword", e.target.value);
                                        }}
                                        onBlur={(e) => validateField("confirmPassword", e.target.value)}
                                    />
                                    {errors.confirmPassword && (
                                        <small className="text-danger">{errors.confirmPassword}</small>
                                    )}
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
