'use client';

import Image from 'next/image';
import Link from 'next/link';
import React, { useState } from 'react';
import { FaEye, FaFacebook, FaGooglePlusG } from 'react-icons/fa6';
import authServices from '../services/auth-services';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Spinner } from 'react-bootstrap';
import { useRouter } from 'next/navigation';
import SweetAlertService from '../services/SweetAlertService';

import { useEffect } from 'react';
import { useGoogleLogin } from '@react-oauth/google';
import { endUserApi } from '../services/endUser-services';

export default function Login() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    savePassword: false,
  });

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e: any) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      toast.error('Please fill in all fields');
      return;
    }

    setLoading(true);

    try {
      const res = await authServices.userAuthenticate({
        email: formData.email,
        password: formData.password
      });

      SweetAlertService.success({ message: 'Login successful!' });

      const { authenticationToken, usersDetails } = res?.data?.data || {};

      if (authenticationToken?.accessToken) {
        localStorage.setItem('authToken', authenticationToken.accessToken);
      }

      if (usersDetails) {
        localStorage.setItem('UserDetails', JSON.stringify(usersDetails));
      }
      // Save token/user if needed
      if (formData.savePassword) {
        localStorage.setItem('savedEmail', formData.email);
        localStorage.setItem('savedPassword', formData.password);
      }

      if (usersDetails?.roleId == '6890734c300a1e50ba68cb5a') { //User
        router.push('/dashboard-my-profile');
      }
      if (usersDetails?.roleId == '6890735b300a1e50ba68cb5b') { //BusinessOwner
        router.push('/dashboard-user');
      }
      if (usersDetails?.roleId == '68907343300a1e50ba68cb59') { //Admin

        router.push('/dashboard-user');
      }



    } catch (error: any) {
      SweetAlertService.failed({
        message: 'Invalid email or password',
        data: { message: error?.response?.data?.message || '' }
      });
    } finally {
      setLoading(false);
    }
  };

  const onLoginGoogleAuthentication = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      try {
        const apiRes = await authServices.googleAuthenticate(tokenResponse.access_token);
        const { authenticationToken, usersDetails } = apiRes?.data || {};
        if (authenticationToken?.accessToken) {
          localStorage.setItem('authToken', authenticationToken.accessToken);
        }
        if (usersDetails) {
          localStorage.setItem('UserDetails', JSON.stringify(usersDetails));
        }
        SweetAlertService.success({ message: 'Google Login successful!' });
        router.push('/#');

        // if (usersDetails?.roleId == '6890734c300a1e50ba68cb5a') router.push('/dashboard-my-profile');
        // if (usersDetails?.roleId == '6890735b300a1e50ba68cb5b') router.push('/bussiness-list');
        // if (usersDetails?.roleId == '68907343300a1e50ba68cb59') router.push('/dashboard-user');

      } catch (err: any) {
        SweetAlertService.failed({
          message: 'Google login failed',
          data: { message: err?.response?.data?.message || '' }
        });
      }
    },
    onError: () => {
      alert('Google Login Failed');
    },
  });



  return (
    <>
      <section className='w-100' style={{ backgroundImage: `url('/img/auth-bg.png')`, backgroundPosition: 'center', backgroundRepeat: 'no-repeat', backgroundColor: '#ffe8ee', backgroundSize: 'cover', height: '100vh' }}>
        <div className="container">
          <div className="row align-items-center justify-content-center">
            <div className="col-xl-5 col-lg-7 col-md-9">
              <div className="authWrap">
                <div className="authhead text-center mb-4">
                  <Link href="/"><Image className="img-fluid" src='/img/icon.png' width={55} height={55} alt="logo" /></Link>
                </div>
                <div className="authbody mb-4">
                  <div className="card rounded-4 p-sm-5 p-4">
                    <div className="card-body p-0">
                      <div className="text-center"><h1 className="mb-2 fs-2">Welcome To ChugCart!</h1></div>
                      <form onSubmit={handleSubmit} className="mt-5 text-start">
                        <div className="form mb-5">
                          <div className="form-group form-border mb-4">
                            <label>User Name</label>
                            <input
                              type="email"
                              name="email"
                              className="form-control"
                              placeholder="name@example.com"
                              value={formData.email}
                              onChange={handleChange}
                              required
                            />
                          </div>

                          <div className="form-group form-border position-relative mb-4">
                            <label>Password</label>
                            <div className="position-relative">
                              <input
                                type={showPassword ? 'text' : 'password'}
                                name="password"
                                className="form-control"
                                placeholder="Password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                              />
                              <FaEye
                                className="toggle-password position-absolute top-50 end-0 translate-middle-y me-3 cursor-pointer"
                                onClick={() => setShowPassword(!showPassword)}
                              />
                            </div>
                          </div>
                          <div className="modal-flex-item d-flex align-items-center justify-content-between mb-3">
                            <div className="modal-flex-first">
                              <div className="form-check form-check-inline">
                                <input
                                  className="form-check-input"
                                  type="checkbox"
                                  name="savePassword"
                                  checked={formData.savePassword}
                                  onChange={handleChange}
                                />
                                <label className="form-check-label">Save Password</label>
                              </div>
                            </div>
                            <div className="modal-flex-last">
                              <Link href="/forgot-password" className="text-primary fw-medium">Forgot Password?</Link>
                            </div>
                          </div>
                          <div className="form-group mb-4">
                            <button type="submit" className="btn btn-primary full-width fw-medium" disabled={loading}>
                              {loading ? (
                                <>
                                  <Spinner animation="border" size="sm" className="me-2" />
                                  Logging in...
                                </>
                              ) : (
                                'Log In'
                              )}
                            </button>
                          </div>


                          {/* <div className="authfooter text-center">
                            <p className="text-dark mb-0 ">
                              <Link href="/login" className="fw-medium text-primary"> Login As Business User</Link>
                            </p>
                          </div> */}
                        </div>
                      </form>
                      <div className="prixer my-5">
                        <div className="devider-wraps position-relative">
                          <div className="devider-text text-muted text-md">Or signin with email</div>
                        </div>
                      </div>

                      <div className="social-login">
                        <div className="d-flex align-items-center justify-content-center flex-wrap gap-3 p-0">
                          <div className="flex-first flex-fill mob-100">
                            <Link
                              href="#"
                              className="btn bg-white border text-dark full-width"
                              onClick={() => onLoginGoogleAuthentication()}
                            >
                              <FaGooglePlusG className="color--googleplus me-2" />
                              <span className="fw-medium text-md">Signin with Google</span>
                            </Link>
                          </div>
                          {/* <div className="flex-last flex-fill mob-100">
                            <Link href="#" className="btn bg-white border  text-dark full-width">
                              <FaFacebook className="color--facebook me-2" />
                              <span className="fw-medium text-md">Signin with Facebook</span>
                            </Link>
                          </div> */}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* <div className="authfooter text-center">
                  <p className="text-dark mb-0">Are you new here?
                    <Link href="/register" className="fw-medium text-primary"> Create an account</Link>
                  </p>
                </div> */}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

