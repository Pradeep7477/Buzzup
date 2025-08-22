'use client'
import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'

import AdminNavbar from '../components/navbar/admin-navbar'
import AdminSidebar from '../components/admin/admin-sidebar'
import BackToTop from '../components/back-to-top'


import { FaHeart } from 'react-icons/fa6'
import authServices from '../services/auth-services'
import SweetAlertService from '../services/SweetAlertService'
export default function MyProfile() {
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        phone: "",
        email: "",
        roleName: ""
    });

    const [userDetails, setUserDetails] = useState<any>(null);

    useEffect(() => {
        const storedDetails = localStorage.getItem('UserDetails');
        if (storedDetails) {
            const parsedDetails = JSON.parse(storedDetails);
            setUserDetails(parsedDetails);

            // patch into formData
            setFormData({
                firstName: parsedDetails.firstName || "",
                lastName: parsedDetails.lastName || "",
                phone: parsedDetails.phone || "",
                email: parsedDetails.email || "",
                roleName: parsedDetails.roleName || ""
            });
        }
    }, []);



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
    const handlePasswordChange = (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        const { name, value } = e.target;
        setPasswordData((prev) => ({
            ...prev,
            [name]: value,
        }));

        // clear error on typing
        setErrors((prev) => ({
            ...prev,
            [name]: "",
        }));
    };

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
        } else if (passwordData.newPassword.length < 8) {
            newErrors.newPassword = "Password must be at least 8 characters";
            isValid = false;
        } else if (!/[0-9]/.test(passwordData.newPassword)) {
            newErrors.newPassword = "Password must contain at least one number";
            isValid = false;
        } else if (!/[!@#$%^&*]/.test(passwordData.newPassword)) {
            newErrors.newPassword = "Password must contain at least one special character";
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
                debugger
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
                                        <div className="col-xl-8 col-lg-8 col-md-7">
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
                                                                    readOnly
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
                                                                    readOnly
                                                                />
                                                            </div>
                                                        </div>

                                                        <div className="col-xl-6">
                                                            <div className="form-group form-border">
                                                                <label>Phone</label>
                                                                <input
                                                                    type="tel"
                                                                    name="phone"
                                                                    className="form-control"
                                                                    value={formData.phone || ""}
                                                                    onChange={handleChange}
                                                                    readOnly
                                                                />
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
                                                </div>
                                            </div>

                                            {/* <div className="card rounded-3 shadow-sm mb-lg-5 mb-4">
                                        <div className="card-body p-4">
                                            
                                            <div className="row align-items-start">
                                                <div className="col-xl-12 col-lg-12 col-md-12 col-12">
                                                    <div className="cardTitle d-flex align-items-center justify-content-start mb-3">
                                                        <h6 className="fw-semibold">Contact Information</h6>
                                                    </div>
                                                </div>
                                            </div>
                                            
                                            <div className="row align-items-start mb-4">
                                            
                                                <div className="col-xl-12 col-lg-12 col-md-12">
                                                    <div className="form-group form-border">
                                                        <label>Address 1</label>
                                                        <input type="text" className="form-control" placeholder="123 Moobek Marg, Sirathu"/>
                                                    </div>
                                                </div>
                                                
                                                <div className="col-xl-6 col-lg-6 col-md-6">
                                                    <div className="form-group form-border">
                                                        <label>City</label>
                                                        <input type="text" className="form-control" placeholder="Denver"/>
                                                    </div>
                                                </div>
                                                
                                                <div className="col-xl-6 col-lg-6 col-md-6">
                                                    <div className="form-group form-border">
                                                        <label>State</label>
                                                        <input type="tel" className="form-control" placeholder="New York"/>
                                                    </div>
                                                </div>
                                                
                                                <div className="col-xl-6 col-lg-6 col-md-6">
                                                    <div className="form-group form-border">
                                                        <label>Country</label>
                                                        <input type="text" className="form-control" placeholder="United State"/>
                                                    </div>
                                                </div>
                                                
                                                <div className="col-xl-6 col-lg-6 col-md-6">
                                                    <div className="form-group form-border">
                                                        <label>Zip Code</label>
                                                        <input type="text" className="form-control" placeholder="HQ4560R"/>
                                                    </div>
                                                </div>
                                                
                                                <div className="col-xl-6 col-lg-6 col-md-6">
                                                    <div className="form-group form-border">
                                                        <label>Latitude</label>
                                                        <input type="text" className="form-control" placeholder="+568452568"/>
                                                    </div>
                                                </div>
                                                
                                                <div className="col-xl-6 col-lg-6 col-md-6">
                                                    <div className="form-group form-border">
                                                        <label>Longitude</label>
                                                        <input type="text" className="form-control" placeholder="-45695824"/>
                                                    </div>
                                                </div>
                                                
                                            </div>
                                            
                                            <div className="row align-items-start">
                                                <div className="col-xl-12 col-lg-12 col-md-12 col-12">
                                                    <div className="cardTitle d-flex align-items-center justify-content-start mb-3">
                                                        <h6 className="fw-semibold">Social Accounts</h6>
                                                    </div>
                                                </div>
                                            </div>
                                            
                                            <div className="row align-items-start">
                                            
                                                <div className="col-xl-6 col-lg-6 col-md-6">
                                                    <div className="form-group form-border">
                                                        <label>Facebook</label>
                                                        <input type="text" className="form-control" placeholder=""/>
                                                    </div>
                                                </div>
                                                
                                                <div className="col-xl-6 col-lg-6 col-md-6">
                                                    <div className="form-group form-border">
                                                        <label>Twitter</label>
                                                        <input type="text" className="form-control"/>
                                                    </div>
                                                </div>
                                                
                                                <div className="col-xl-6 col-lg-6 col-md-6">
                                                    <div className="form-group form-border">
                                                        <label>LinkedIn</label>
                                                        <input type="tel" className="form-control"/>
                                                    </div>
                                                </div>
                                                
                                                <div className="col-xl-6 col-lg-6 col-md-6">
                                                    <div className="form-group form-border">
                                                        <label>Dribbble</label>
                                                        <input type="text" className="form-control"/>
                                                    </div>
                                                </div>
                                                
                                                <div className="col-xl-6 col-lg-6 col-md-6">
                                                    <div className="form-group form-border">
                                                        <label>Pinterest</label>
                                                        <input type="text" className="form-control"/>
                                                    </div>
                                                </div>
                                                
                                                <div className="col-xl-6 col-lg-6 col-md-6">
                                                    <div className="form-group form-border">
                                                        <label>Vimeo URL</label>
                                                        <input type="text" className="form-control"/>
                                                    </div>
                                                </div>
                                                
                                                <div className="col-xl-6 col-lg-6 col-md-6">
                                                    <div className="form-group form-border">
                                                        <label>Youtube URL</label>
                                                        <input type="text" className="form-control"/>
                                                    </div>
                                                </div>
                                                
                                                <div className="col-xl-6 col-lg-6 col-md-6">
                                                    <div className="form-group form-border">
                                                        <label>Website URL</label>
                                                        <input type="text" className="form-control"/>
                                                    </div>
                                                </div>
                                                
                                                <div className="col-xl-12 col-lg-12 col-md-12">
                                                    <div className="d-flex align-items-center justify-content-start flex-wrap gap-3 mt-3">
                                                        <button className="btn btn-primary fw-medium flex-fill" type="button">Update Profile</button>
                                                        <button className="btn btn-light-primary fw-medium flex-fill" type="button">Reset Profile</button>
                                                    </div>
                                                </div>
                                                
                                            </div>
                                            
                                        </div>
                                    </div> */}

                                            <div className="card rounded-3 shadow-sm">
                                                <div className="card-body p-4">
                                                    <div className="row align-items-start">
                                                        <div className="col-12">
                                                            <h6 className="fw-semibold mb-3">Change Password</h6>
                                                        </div>
                                                    </div>

                                                    <div className="row align-items-start">
                                                        <div className="col-12">
                                                            <div className="form-group form-border mb-2">
                                                                <label>Old Password</label>
                                                                <input
                                                                    type="password"
                                                                    className="form-control"
                                                                    name="currentPassword"
                                                                    value={passwordData.currentPassword}
                                                                    onChange={handlePasswordChange}
                                                                />
                                                                {errors.currentPassword && (
                                                                    <small className="text-danger">{errors.currentPassword}</small>
                                                                )}
                                                            </div>
                                                        </div>

                                                        <div className="col-md-6">
                                                            <div className="form-group form-border mb-2">
                                                                <label>New Password</label>
                                                                <input
                                                                    type="password"
                                                                    className="form-control"
                                                                    name="newPassword"
                                                                    value={passwordData.newPassword}
                                                                    onChange={handlePasswordChange}
                                                                />
                                                                {errors.newPassword && (
                                                                    <small className="text-danger">{errors.newPassword}</small>
                                                                )}
                                                            </div>
                                                        </div>

                                                        <div className="col-md-6">
                                                            <div className="form-group form-border mb-2">
                                                                <label>Confirm Password</label>
                                                                <input
                                                                    type="password"
                                                                    className="form-control"
                                                                    name="confirmPassword"
                                                                    value={passwordData.confirmPassword}
                                                                    onChange={handlePasswordChange}
                                                                />
                                                                {errors.confirmPassword && (
                                                                    <small className="text-danger">{errors.confirmPassword}</small>
                                                                )}
                                                            </div>
                                                        </div>

                                                        <div className="col-12">
                                                            <div className="d-flex align-items-center justify-content-start flex-wrap gap-3 mt-3">
                                                                <button
                                                                    className="btn btn-primary fw-samall flex-fill"
                                                                    type="button"
                                                                    onClick={handleSubmit}
                                                                >
                                                                    Change Password
                                                                </button>
                                                                {/* <button
                                                                    className="btn btn-light-primary fw-medium flex-fill"
                                                                    type="button"
                                                                >
                                                                    Delete Account
                                                                </button> */}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>


                                        </div>

                                        <div className="col-xl-4 col-lg-4 col-md-5">
                                            <div className="card rounded-3 shadow-sm">
                                                <div className="card-body py-5 p-4">
                                                    <div className="dash-prf-start d-flex flex-column align-items-start justify-content-start">
                                                        <div className="dash-prf-start-upper mx-auto">
                                                            <div className="dash-prf-start-thumb w-40 h-40 mb-2">
                                                                <figure>
                                                                    <Image
                                                                        src={userDetails?.profileImage || "/img/team-12.jpg"}
                                                                        width={0}
                                                                        height={0}
                                                                        sizes="100vw"
                                                                        style={{ width: "100%", height: "100%" }}
                                                                        className="img-fluid circle"
                                                                        alt="User Image"
                                                                    />
                                                                </figure>

                                                            </div>
                                                        </div>
                                                        <div className="dash-prf-start-bottom mx-auto mt-3">
                                                            <div className="upload-btn-wrapper small">
                                                                <button className="btn btn-md btn-light-primary fw-medium">Change Profile Image</button>
                                                                <input type="file" name="myfile" />
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="row align-items-start g-4">
                                        <div className="col-xl-12 col-lg-12 col-md-12">
                                            © {new Date().getFullYear()} ListingHub. Develop with <FaHeart className="ms-1 text-danger"></FaHeart>  By <Link href="https://shreethemes.in/" target="_blank">Shreethemes</Link>
                                        </div>
                                    </div>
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
