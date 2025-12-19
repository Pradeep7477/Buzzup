'use client'
import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'

import AdminNavbar from '../components/navbar/admin-navbar'
import AdminSidebar from '../components/admin/admin-sidebar'
import BackToTop from '../components/back-to-top'


import { FaHeart } from 'react-icons/fa6'
import authServices, { UpdateUserRegistration } from '../services/auth-services'
import SweetAlertService from '../services/SweetAlertService'
import { message } from '../data/data'
export default function MyProfile() {
    const [loading, setLoading] = useState(false);
    type LoadingAction = "update" | "remove" | null;
    const [loadingAction, setLoadingAction] = useState<LoadingAction>(null);
    // At least 8 chars, one uppercase, one lowercase, one number, one special char
    const strongPasswordRegex =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;


    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        roleName: "",
        phoneNumber: ""
    });

    const [userDetails, setUserDetails] = useState<any>(null);
    // individual toggle states
    const [showCurrent, setShowCurrent] = useState(false);
    const [showNew, setShowNew] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);

    // Update preview when userDetails loads
    useEffect(() => {
        if (userDetails?.profileImage) {
            setPreview(userDetails.profileImage);
        }
    }, [userDetails]);


    useEffect(() => {
        const storedDetails = localStorage.getItem('UserDetails');
        if (storedDetails) {
            const parsedDetails = JSON.parse(storedDetails);
            setUserDetails(parsedDetails);


            // patch into formData
            setFormData({
                firstName: parsedDetails.firstName || "",
                lastName: parsedDetails.lastName || "",
                email: parsedDetails.email || "",
                roleName: parsedDetails.roleName || "",
                phoneNumber: parsedDetails.phoneNumber
            });
        }
    }, []);

    const isUser = formData.roleName === "User";


    // Password state
    const [passwordData, setPasswordData] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: ""
    });
    const [errors, setErrors] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
    });



    // Handles profile form inputs
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    // Handles password form inputs
    // Handles password form inputs
    // Handles password form inputs with live validation
    const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;

        setPasswordData((prev) => ({
            ...prev,
            [name]: value,
        }));

        let errorMsg = "";

        if (name === "newPassword") {
            if (value.length < 8) {
                errorMsg = "Password must be at least 8 characters";
            } else if (!/[0-9]/.test(value)) {
                errorMsg = "Password must contain at least one number";
            } else if (!/[!@#$%^&*]/.test(value)) {
                errorMsg = "Password must contain at least one special character";
            }
        }

        if (name === "confirmPassword") {
            if (value !== passwordData.newPassword) {
                errorMsg = "Passwords do not match";
            }
        }

        // Clear old password error on typing
        if (name === "currentPassword" && !value.trim()) {
            errorMsg = "Old password is required";
        }

        setErrors((prev) => ({
            ...prev,
            [name]: errorMsg,
        }));
    };


    // Validation logic
    // Validation logic
    const validate = () => {
        let isValid = true;
        let newErrors = { currentPassword: "", newPassword: "", confirmPassword: "" };

        if (!passwordData.currentPassword.trim()) {
            newErrors.currentPassword = "Old password is required";
            isValid = false;
        }

        if (!passwordData.newPassword.trim()) {
            newErrors.newPassword = "New password is required";
            isValid = false;
        } else if (!strongPasswordRegex.test(passwordData.newPassword)) {
            newErrors.newPassword =
                "Password must be at least 8 characters, include uppercase, lowercase, number, and special character";
            isValid = false;
        }

        if (passwordData.confirmPassword !== passwordData.newPassword) {
            newErrors.confirmPassword = "Passwords do not match";
            isValid = false;
        }

        setErrors(newErrors);
        return isValid;
    };


    // Password form submit
    const handleSubmit = async () => {
        if (!validate()) return;

        const payload = {
            currentPassword: passwordData.currentPassword,
            newPassword: passwordData.newPassword,
        };

        try {
            const response = await authServices.ChangePassword(payload);

            if (response?.isSuccessful) {
                SweetAlertService.success({
                    message: response?.messageDetail?.message || "Password changed successfully !",
                });

                // reset form after success
                setPasswordData({
                    currentPassword: "",
                    newPassword: "",
                    confirmPassword: "",
                });
            } else {
                SweetAlertService.error(response?.messageDetail?.message || "Failed to change password ! ");

            }
        } catch (error: any) {
            SweetAlertService.error(error?.response?.messageDetail?.message || "Failed to change password !");

        }
    };


    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [preview, setPreview] = useState<string>(userDetails?.profileImage || "/img/team-12.jpg");

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setSelectedFile(file);
            setPreview(URL.createObjectURL(file)); // preview immediately
        }
    };
    const fileToBase64 = (file: File): Promise<string> =>
        new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => resolve(reader.result as string);
            reader.onerror = (error) => reject(error);
        });

    const handleSaveProfile = async () => {

        if (!userDetails) return;
        setLoadingAction("update");
        try {
            let imageUrl = userDetails?.profileImage;

            // if a new file is selected, convert to base64
            if (selectedFile) {
                imageUrl = await fileToBase64(selectedFile);
            }

            // ✅ only send required fields
            const payload = {
                firstName: formData.firstName,
                lastName: formData.lastName,
                email: formData.email,
                phone: formData.phoneNumber,
                profileImage: imageUrl,
            };

            const response = await UpdateUserRegistration(payload);

            if (response?.isSuccessful) {
                // update local storage with only the fields you want to keep
                const updatedUser = { ...userDetails, ...payload };
                localStorage.setItem("UserDetails", JSON.stringify(updatedUser));
                setUserDetails(updatedUser);

                SweetAlertService.success({ message: "Profile updated successfully" });
            } else {
                SweetAlertService.failed({
                    message: 'Failed to update profile',
                    data: { message: response?.data?.message || '' }
                });
            }
        } catch (error: any) {
            SweetAlertService.failed({
                message: "Failed to update profile",
                data: { message: error?.response?.message || "Something went wrong!" },
            });
        }
        finally {
            setLoadingAction(null);// stop loading
        }
    };

    const handleRemoveProfile = async () => {
        if (!userDetails) return;
      setLoadingAction("remove");
        try {
            const payload = {
                firstName: formData.firstName,
                lastName: formData.lastName,
                email: formData.email,
                phone: formData.phoneNumber,
                profileImage: null, // 🚨 send null here
            };

            const response = await UpdateUserRegistration(payload);

            if (response?.isSuccessful) {
                const updatedUser = { ...userDetails, ...payload };
                localStorage.setItem("UserDetails", JSON.stringify(updatedUser));
                setUserDetails(updatedUser);

                SweetAlertService.success({ message: "Profile removed successfully" });
            } else {
                SweetAlertService.failed({
                    message: 'Failed to remove profile',
                    data: { message: response?.data?.message || '' }
                });
            }
        } catch (error: any) {
            SweetAlertService.failed({
                message: "Failed to remove profile",
                data: { message: error?.response?.message || "Something went wrong!" },
            });
        }
        finally {
           setLoadingAction(null);// stop loading
        }
    };




    const handleProfileImageSave = async () => {
        if (!userDetails) return;

        try {
            let imageUrl = userDetails?.profileImageUrl;

            if (selectedFile) {
                imageUrl = await fileToBase64(selectedFile); // convert to base64
            }

            const payload = {
                firstName: userDetails.firstName,
                lastName: userDetails.lastName,
                email: userDetails.email,
                phone: userDetails.phone,
                profileImage: imageUrl,
            };

            const response = await UpdateUserRegistration(payload);

            if (response?.isSuccessful) {
                const updatedUser = { ...userDetails, profileImageUrl: imageUrl };
                localStorage.setItem("UserDetails", JSON.stringify(updatedUser));
                setUserDetails(updatedUser);

                SweetAlertService.success({ message: "Profile updated successfully" });
            } else {
                SweetAlertService.failed({
                    message: response?.messageDetail?.message || "Failed to update profile",
                    data: { message: response?.messageDetails?.message || '' }
                });
            }
        } catch (error: any) {
            SweetAlertService.failed({
                message: error?.response?.message || "Something went wrong",
                data: { message: error?.response?.messageDetails?.message || '' }
            });
        }
    };


    return (
        <>
            <AdminNavbar />

            <section className="p-0">
                <div className="container-fluid p-0">
                    <div className="row user-dashboard g-0">
                        <AdminSidebar />
                        <div className="col-xl-10 col-lg-9 col-md-12 pt-lg-0 pt-5">
                            <div className="user-dashboard-box bg-light">
                                <div className="dashHeader p-xl-5 p-4 pb-xl-0 pb-0 py-lg-0 py-5">
                                    <h2 className="fw-medium mb-0">My Profile</h2>
                                </div>

                                <div className="dashCaption p-xl-5 p-3 p-md-4">
                                    <div className="row align-items-start g-4 mb-lg-5 mb-4">
                                        <div className={isUser ? "col-12" : "col-xl-8 col-lg-8 col-md-7"}>

                                            <div className="card rounded-3 shadow-sm mb-lg-5 mb-4">
                                                <div className="card-body p-4">
                                                    <div className="row align-items-start">
                                                        <div className="col-xl-12">
                                                            <div className="cardTitle d-flex align-items-center justify-content-start mb-3">
                                                                <h6 className="fw-semibold">Basic information</h6>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <div className="row align-items-start">
                                                        <div className="col-xl-6">
                                                            <div className="form-group form-border">
                                                                <label>First Name</label>
                                                                <input
                                                                    type="text"
                                                                    name="firstName"
                                                                    className="form-control"
                                                                    value={formData.firstName || ""}
                                                                    onChange={handleChange}
                                                                    readOnly={isUser}

                                                                />
                                                            </div>
                                                        </div>

                                                        <div className="col-xl-6">
                                                            <div className="form-group form-border">
                                                                <label>Last Name</label>
                                                                <input
                                                                    type="text"
                                                                    name="lastName"
                                                                    className="form-control"
                                                                    value={formData.lastName || ""}
                                                                    onChange={handleChange}
                                                                    readOnly={isUser}

                                                                />
                                                            </div>
                                                        </div>

                                                        <div className="col-xl-6">
                                                            <div className="form-group form-border">
                                                                <label>Phone</label>
                                                                <input
                                                                    type="text" // use text to control length properly
                                                                    name="phoneNumber"
                                                                    className="form-control"
                                                                    value={formData.phoneNumber || ""}
                                                                    maxLength={10} // prevent typing more than 10 digits
                                                                    onChange={(e) => {
                                                                        const value = e.target.value.replace(/\D/g, ""); // allow only digits
                                                                        if (value.length <= 10) {
                                                                            setFormData({ ...formData, phoneNumber: value });
                                                                        }
                                                                    }}
                                                                    readOnly={isUser}
                                                                />
                                                                {formData.phoneNumber && formData.phoneNumber.length !== 10 && (
                                                                    <span style={{ color: "red", fontSize: "0.8rem" }}>
                                                                        Phone number must be exactly 10 digits
                                                                    </span>
                                                                )}
                                                            </div>
                                                        </div>


                                                        <div className="col-xl-6">
                                                            <div className="form-group form-border">
                                                                <label>Email</label>
                                                                <input
                                                                    type="email"
                                                                    name="email"
                                                                    className="form-control"
                                                                    value={formData.email || ""}
                                                                    onChange={handleChange}
                                                                    readOnly

                                                                />
                                                            </div>
                                                        </div>

                                                        <div className="col-xl-12">
                                                            <div className="form-group form-border">
                                                                <label>Role</label>
                                                                <input
                                                                    type="text"
                                                                    name="roleName"
                                                                    className="form-control"
                                                                    value={formData.roleName || ""}
                                                                    onChange={handleChange}
                                                                    readOnly // Role usually isn't editable
                                                                />
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="col-12">
                                                        <div className="d-flex align-items-center justify-content-start flex-wrap gap-3 mt-3">
                                                            <button
                                                                className="btn btn-primary fw-small flex-fill d-flex align-items-center justify-content-center"
                                                                type="button"
                                                                onClick={handleSaveProfile}
                                                                disabled={loading || isUser} // disable while loading
                                                            >
                                                                {loading ? (
                                                                    <>
                                                                        <span
                                                                            className="spinner-border spinner-border-sm me-2"
                                                                            role="status"
                                                                            aria-hidden="true"
                                                                        ></span>
                                                                        Updating...
                                                                    </>
                                                                ) : (
                                                                    "Update Profile"
                                                                )}
                                                            </button>


                                                        </div>

                                                    </div>
                                                </div>
                                            </div>
                                            {/* CHANGE PASSWORD — HIDDEN FOR USER */}
                                            {!isUser && (
                                                <div className="card rounded-3 shadow-sm">
                                                    <div className="card-body p-4">
                                                        <div className="row">
                                                            <div className="col-12">
                                                                <h6 className="fw-semibold mb-3">Change Password</h6>
                                                            </div>

                                                            {/* Old Password */}
                                                            <div className="col-12 mb-3 position-relative">
                                                                <label className="form-label fw-semibold">Old Password</label>
                                                                <input
                                                                    type={showCurrent ? "text" : "password"}
                                                                    className={`form-control rounded-3 border-${errors.currentPassword ? "danger" : "black"
                                                                        }`}
                                                                    name="currentPassword"
                                                                    placeholder="Enter old password"
                                                                    value={passwordData.currentPassword}
                                                                    onChange={handlePasswordChange}
                                                                />
                                                                <span
                                                                    className="position-absolute"
                                                                    style={{
                                                                        right: "15px",
                                                                        top: "60%",
                                                                        transform: "translateY(-50%)",
                                                                        cursor: "pointer",
                                                                    }}
                                                                    onClick={() => setShowCurrent(!showCurrent)}
                                                                >
                                                                    {showCurrent ? "🙈" : "👁️"}
                                                                </span>
                                                                {errors.currentPassword && (
                                                                    <div className="text-danger small mt-1">{errors.currentPassword}</div>
                                                                )}
                                                            </div>

                                                            {/* New Password */}
                                                            <div className="col-md-6 mb-3 position-relative">
                                                                <label className="form-label fw-semibold">New Password</label>
                                                                <input
                                                                    type={showNew ? "text" : "password"}
                                                                    className={`form-control rounded-3 border-${errors.newPassword ? "danger" : "black"
                                                                        }`}
                                                                    name="newPassword"
                                                                    placeholder="Enter new password"
                                                                    value={passwordData.newPassword}
                                                                    onChange={handlePasswordChange}
                                                                />
                                                                <span
                                                                    className="position-absolute"
                                                                    style={{
                                                                        right: "15px",
                                                                        top: "60%",
                                                                        transform: "translateY(-50%)",
                                                                        cursor: "pointer",
                                                                    }}
                                                                    onClick={() => setShowNew(!showNew)}
                                                                >
                                                                    {showNew ? "🙈" : "👁️"}
                                                                </span>
                                                                {errors.newPassword && (
                                                                    <div className="text-danger small mt-1">{errors.newPassword}</div>
                                                                )}
                                                            </div>

                                                            {/* Confirm Password */}
                                                            <div className="col-md-6 mb-3 position-relative">
                                                                <label className="form-label fw-semibold">Confirm Password</label>
                                                                <input
                                                                    type={showConfirm ? "text" : "password"}
                                                                    className={`form-control rounded-3 border-${errors.confirmPassword ? "danger" : "black"
                                                                        }`}
                                                                    name="confirmPassword"
                                                                    placeholder="Confirm new password"
                                                                    value={passwordData.confirmPassword}
                                                                    onChange={handlePasswordChange}
                                                                />
                                                                <span
                                                                    className="position-absolute"
                                                                    style={{
                                                                        right: "15px",
                                                                        top: "60%",
                                                                        transform: "translateY(-50%)",
                                                                        cursor: "pointer",
                                                                    }}
                                                                    onClick={() => setShowConfirm(!showConfirm)}
                                                                >
                                                                    {showConfirm ? "🙈" : "👁️"}
                                                                </span>
                                                                {errors.confirmPassword && (
                                                                    <div className="text-danger small mt-1">{errors.confirmPassword}</div>
                                                                )}
                                                            </div>

                                                            {/* Submit Button */}
                                                            <div className="col-12">
                                                                <button
                                                                    className="btn btn-primary w-100 fw-semibold"
                                                                    type="button"
                                                                    onClick={handleSubmit}
                                                                >
                                                                    Change Password
                                                                </button>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            )}

                                        </div>
                                        {/* RIGHT SIDEBAR (Profile Image) — HIDDEN FOR USER */}
                                        {!isUser && (
                                            <div className="col-xl-4 col-lg-4 col-md-5">
                                                <div className="card rounded-3 shadow-sm">
                                                    <div className="card-body py-5 p-4">
                                                        <div className="dash-prf-start d-flex flex-column align-items-start justify-content-start">
                                                            <div className="dash-prf-start-upper mx-auto">
                                                                <div className="dash-prf-start-thumb w-40 h-40 mb-2">
                                                                    <figure>
                                                                        {/* <Image
                                                                        src={userDetails?.profileImage || "/img/team-12.jpg"}
                                                                        width={0}
                                                                        height={0}
                                                                        sizes="100vw"
                                                                        style={{ width: "100%", height: "100%" }}
                                                                        className="img-fluid circle"
                                                                        alt="User Image"
                                                                    /> */}
                                                                        <div className="profile-img-wrapper" style={{ width: "120px", height: "120px", borderRadius: "50%", overflow: "hidden" }}>
                                                                            <Image
                                                                                src={preview || "/img/team-12.jpg"}
                                                                                alt="User Image"
                                                                                width={120}
                                                                                height={120}
                                                                                className="object-cover"
                                                                            />
                                                                        </div>
                                                                    </figure>

                                                                </div>
                                                            </div>
                                                            <div className="dash-prf-start-bottom mx-auto mt-3">
                                                                <div className="upload-btn-wrapper small d-flex gap-2">
                                                                    {/* Change Profile Image */}
                                                                    <button
                                                                        className="btn btn-md btn-light-primary fw-medium flex-fill"
                                                                        onClick={handleProfileImageSave}
                                                                        type="button"
                                                                    >
                                                                        Change Profile
                                                                    </button>
                                                                    <input type="file" name="myfile" onChange={handleFileChange} />

                                                                    {/* Remove Profile Image */}
                                                                    <button
                                                                        className=" btn btn-md btn-light-primary fw-medium flex-fill"
                                                                        type="button"
                                                                        onClick={handleRemoveProfile}
                                                                        disabled={loading}
                                                                    >
                                                                        {loading ? (
                                                                            <>
                                                                                <span
                                                                                    className="spinner-border spinner-border-sm me-2"
                                                                                    role="status"
                                                                                    aria-hidden="true"
                                                                                ></span>
                                                                                Removing...
                                                                            </>
                                                                        ) : (
                                                                            "Remove Profile "
                                                                        )}
                                                                    </button>
                                                                </div>

                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    {/* <div className="row align-items-start g-4">
                                        <div className="col-xl-12 col-lg-12 col-md-12">
                                            © {new Date().getFullYear()} ListingHub. Develop with <FaHeart className="ms-1 text-danger"></FaHeart>  By <Link href="https://shreethemes.in/" target="_blank">Shreethemes</Link>
                                        </div>
                                    </div> */}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <BackToTop />
        </>
    )
}
