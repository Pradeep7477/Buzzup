'use client';
import React, { useState, ChangeEvent, FormEvent } from 'react'
import Link from 'next/link'
import {
  FaBriefcase, FaDribbble, FaFacebookF, FaGlobe, FaHeadset,
  FaInstagram, FaLinkedin, FaPaperPlane, FaTwitter
} from 'react-icons/fa6'
import { toast } from 'react-toastify'

import NavbarLight from '../components/navbar/navbar-light'
import FooterTop from '../components/footer-top'
import Footer from '../components/footer/footer'
import BackToTop from '../components/back-to-top';
import endUserServices from '../services/endUser-services';
import SweetAlertService from '../services/SweetAlertService';

interface FormData {
  name: string;
  email: string;
  phoneNumber: string;
  subject: string;
  query: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phoneNumber?: string;
  subject?: string;
  query?: string;
}

export default function ContactUs() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phoneNumber: '',
    subject: '',
    query: ''
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;

    // Prevent spaces at the start for all fields
    let processedValue = value;
    if (value.startsWith(' ')) {
      processedValue = value.trimStart();
    }

    // For email field, prevent spaces entirely
    if (name === 'email' && value.includes(' ')) {
      processedValue = value.replace(/\s/g, '');
    }

    setFormData(prev => ({
      ...prev,
      [name]: processedValue
    }));

    // Validate the field immediately
    validateField(name, processedValue);
  };

  const handleBlur = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    
    // Trim trailing whitespace for all fields on blur and validate
    const trimmedValue = value.trim();
    setFormData(prev => ({
      ...prev,
      [name]: trimmedValue
    }));
    validateField(name, trimmedValue);
  };

  const validateField = (name: string, value: string) => {
    const nameRegex = /^[a-zA-Z]+(?: [a-zA-Z]+)*$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[0-9]{10}$/;

    let error = '';

    switch (name) {
      case 'name':
        if (!value) {
          error = 'Name is required.';
        } else if (value !== value.trim()) {
          error = 'Name should not contain spaces at the beginning or end.';
        } else if (!nameRegex.test(value)) {
          error = 'Please enter a valid name.';
        }
        break;

      case 'email':
        if (value) {
          if (value.includes(' ')) {
            error = 'Email should not contain spaces.';
          } else if (!emailRegex.test(value)) {
            error = 'Please enter a valid email address.';
          }
        }
        break;

      case 'phoneNumber':
        if (!value) {
          error = 'Phone number is required.';
        } else if (value !== value.trim()) {
          error = 'Phone number should not contain spaces at the beginning or end.';
        } else if (!phoneRegex.test(value)) {
          error = 'Please enter a valid 10-digit mobile number.';
        }
        break;

      case 'query':
        if (!value) {
          error = 'Query is required.';
        } else if (value !== value.trim()) {
          error = 'Query should not contain spaces at the beginning or end.';
        }
        break;

      case 'subject':
        if (value !== value.trim()) {
          error = 'Subject should not contain spaces at the beginning or end.';
        }
        break;
    }

    setErrors(prev => ({
      ...prev,
      [name]: error
    }));
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    const nameRegex = /^[a-zA-Z]+(?: [a-zA-Z]+)*$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[0-9]{10}$/;

    // Name validation
    if (!formData.name) {
      newErrors.name = "Name is required.";
    } else if (formData.name !== formData.name.trim()) {
      newErrors.name = "Name should not contain spaces at the beginning or end.";
    } else if (!nameRegex.test(formData.name)) {
      newErrors.name = "Please enter a valid name.";
    }

    // Phone number validation (mandatory)
    if (!formData.phoneNumber) {
      newErrors.phoneNumber = "Phone number is required.";
    } else if (formData.phoneNumber !== formData.phoneNumber.trim()) {
      newErrors.phoneNumber = "Phone number should not contain spaces at the beginning or end.";
    } else if (!phoneRegex.test(formData.phoneNumber)) {
      newErrors.phoneNumber = "Please enter a valid 10-digit mobile number.";
    }

    // Email validation (non-mandatory - only validate if provided)
    if (formData.email) {
      if (formData.email.includes(' ')) {
        newErrors.email = "Email should not contain spaces.";
      } else if (!emailRegex.test(formData.email)) {
        newErrors.email = "Please enter a valid email address.";
      }
    }

    // Query validation
    if (!formData.query) {
      newErrors.query = "Query is required.";
    } else if (formData.query !== formData.query.trim()) {
      newErrors.query = "Query should not contain spaces at the beginning or end.";
    }

    // Subject validation (optional)
    if (formData.subject && formData.subject !== formData.subject.trim()) {
      newErrors.subject = "Subject should not contain spaces at the beginning or end.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    
    // Trim all fields before validation and submission
    const trimmedFormData = {
      ...formData,
      name: formData.name.trim(),
      subject: formData.subject.trim(),
      email: formData.email.trim(),
      phoneNumber: formData.phoneNumber.trim(),
      query: formData.query.trim()
    };
    
    setFormData(trimmedFormData);
    
    // Validate the full form before submitting
    if (!validateForm()) return; // Stop submission if invalid

    setIsSubmitting(true)

    try {
      let response;
      response = await endUserServices.AddQuery(trimmedFormData);
      if (response) {
        setIsSuccess(true)
        setFormData({
          name: '',
          email: '',
          phoneNumber: '',
          subject: '',
          query: ''
        })
        if (response?.isSuccessful) {
          SweetAlertService.success({ message: response.messageDetail?.message });
        }
      } else {
        toast.error(response.message || 'Failed to send message. Please try again.')
      }
    } catch (error) {
      toast.error('An error occurred. Please try again.')
      console.error('Error submitting form:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleNumberKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const allowedKeys = ['Backspace', 'ArrowLeft', 'ArrowRight', 'Delete', 'Tab'];
    if (!/[0-9]/.test(e.key) && !allowedKeys.includes(e.key)) {
      e.preventDefault();
    }
  };

  return (
    <>
      <NavbarLight />

      {/* Header Section */}
      <section
        className="bg-cover position-relative text-white"
        style={{
          backgroundImage: `url('/img/liquor_store.jpg')`,
          padding: '120px 0',
          backgroundPosition: 'center',
          backgroundSize: 'cover'
        }}
        data-overlay="6"
      >
        <div className="container text-center">
          <h1 className="display-4 fw-bold text-white">Contact Us</h1>
          <p className="lead mt-3 mb-0 text-white">Discover bars, pubs & parties near you.</p>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="row text-center g-4">
            {[
              {
                icon: <FaBriefcase />,
                title: 'Drop a Mail',
                content: (
                  <>
                    BuzzUpp25@gmail.com
                    <br />
                    support@solzit.com
                  </>
                )
              },
              {
                icon: <FaHeadset />,
                title: 'Call Us',
                content: (
                  <>
                    (0522) 2563568
                    <br />
                    +91 747 7061 782
                  </>
                )
              },
              {
                icon: <FaGlobe />,
                title: 'Connect with Social',
                content: (
                  <>
                    <p>Let's connect via social media</p>
                    <div className="d-flex justify-content-center gap-2">
                      <Link className="btn btn-outline-dark btn-sm rounded-circle" href="https://www.linkedin.com/company/buzzuppp/"><FaLinkedin /></Link>
                    </div>
                  </>
                )
              }
            ].map((card, index) => (
              <div className="col-md-4" key={index}>
                <div className="shadow-sm rounded-4 p-4 bg-white h-100 border text-center">
                  <div className="fs-2 text-primary mb-3">{card.icon}</div>
                  <h5 className="mb-2">{card.title}</h5>
                  <div className="text-muted">{card.content}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form + Map */}
      <section className="py-5">
        <div className="container">
          <div className="row align-items-start g-4">
            {/* Contact Form */}
            <div className="col-lg-7">
              <h2 className="mb-3">Let's Talk — We'd Love to Hear From You</h2>
              <p className="text-muted mb-4">Have a question about BuzzUpp, features, or your account? Drop us a message through the form below or email us directly.</p>

              <form onSubmit={handleSubmit}>
                <div className="row g-3">
                  <div className="col-md-6">
                    <div className="form-group">
                      <label className="form-label">Your Name<span style={{ color: 'red' }}>*</span></label>
                      <input
                        type="text"
                        name="name"
                        className={`form-control rounded-3 shadow-sm bg-light ${errors.name ? 'is-invalid' : ''}`}
                        value={formData.name}
                        onChange={handleChange}
                        onBlur={handleBlur}
                      />
                      {errors.name && <div className="text-danger small mt-1">{errors.name}</div>}
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="form-group">
                      <label className="form-label">Email ID</label>
                      <input
                        type="email"
                        name="email"
                        className={`form-control rounded-3 shadow-sm bg-light ${errors.email ? 'is-invalid' : ''}`}
                        value={formData.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                      />
                      {errors.email && <div className="text-danger small mt-1">{errors.email}</div>}
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="form-group">
                      <label className="form-label">Phone Number<span style={{ color: 'red' }}>*</span></label>
                      <input
                        type="text"
                        name="phoneNumber"
                        className={`form-control rounded-3 shadow-sm bg-light ${errors.phoneNumber ? 'is-invalid' : ''}`}
                        value={formData.phoneNumber}
                        onChange={handleChange}
                        onKeyDown={handleNumberKeyPress}
                        maxLength={10}
                        onBlur={handleBlur}
                      />
                      {errors.phoneNumber && <div className="text-danger small mt-1">{errors.phoneNumber}</div>}
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="form-group">
                      <label className="form-label">Subject</label>
                      <input
                        type="text"
                        name="subject"
                        className={`form-control rounded-3 shadow-sm bg-light ${errors.subject ? 'is-invalid' : ''}`}
                        value={formData.subject}
                        onChange={handleChange}
                        onBlur={handleBlur}
                      />
                      {errors.subject && <div className="text-danger small mt-1">{errors.subject}</div>}
                    </div>
                  </div>

                  <div className="col-12">
                    <label className="form-label">Your Query<span style={{ color: 'red' }}>*</span></label>
                    <textarea
                      name="query"
                      className={`form-control rounded-3 shadow-sm bg-light ${errors.query ? 'is-invalid' : ''}`}
                      rows={5}
                      value={formData.query}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    ></textarea>
                    {errors.query && <div className="text-danger small mt-1">{errors.query}</div>}
                  </div>

                  <div className="col-12">
                    <button
                      type="submit"
                      className="btn btn-primary d-flex align-items-center gap-2"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? 'Sending...' : 'Send Message'} <FaPaperPlane />
                    </button>
                  </div>
                </div>
              </form>
            </div>

            {/* Map */}
            <div className="col-lg-5">
              <div className="rounded-4 shadow-sm overflow-hidden">
                <iframe
                  className="w-100"
                  height="450"
                  style={{ border: 0 }}
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.9663095343008!2d-74.00425878428698!3d40.74076684379132!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259bf5c1654f3%3A0xc80f9cfce5383d5d!2sGoogle!5e0!3m2!1sen!2sin!4v1586000412513!5m2!1sen!2sin"
                  allowFullScreen
                  aria-hidden="false"
                  tabIndex={0}
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FooterTop />
      <Footer />
      <BackToTop />
    </>
  )
}