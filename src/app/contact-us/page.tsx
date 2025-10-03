'use client';
import React, { useState, ChangeEvent, FormEvent } from 'react'
import Link from 'next/link'
import {
  FaBriefcase, FaDribbble, FaFacebookF, FaGlobe, FaHeadset,
  FaInstagram, FaLinkedin, FaPaperPlane, FaTwitter
} from 'react-icons/fa6'
import { toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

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

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Validate the field immediately
    validateField(name, value);
  };

  const validateField = (name: string, value: string) => {
    const nameRegex = /^[a-zA-Z]+(?: [a-zA-Z]+)*$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[0-9]{10,15}$/;

    let error = '';

    switch (name) {
      case 'name':
        if (!value.trim()) error = 'Name is required.';
        else if (!nameRegex.test(value.trim())) error = 'Please enter a valid name.';
        break;

      case 'email':
        if (value && !emailRegex.test(value)) error = 'Please enter a valid email address.';
        break;

      case 'phoneNumber':
        if (value && !phoneRegex.test(value))
          error = 'Please enter a valid phone number (10-15 digits).';
        break;

      case 'query':
        if (!value.trim()) error = 'Query is required.';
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
    const phoneRegex = /^[0-9]{10,15}$/;

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = "Name is required.";
    } else if (!nameRegex.test(formData.name.trim())) {
      newErrors.name = "Please enter a valid name.";
    }

    // Either email or phone required - but only show error on phone field if both are empty
    if (!formData.email.trim() && !formData.phoneNumber.trim()) {
      newErrors.phoneNumber = "Either email or phone number is required.";
      // Don't set email error here to avoid showing validation on non-mandatory field
    } else {
      // Validate email only if provided
      if (formData.email.trim() && !emailRegex.test(formData.email.trim())) {
        newErrors.email = "Please enter a valid email address.";
      }
      // Validate phone only if provided
      if (formData.phoneNumber.trim() && !phoneRegex.test(formData.phoneNumber.trim())) {
        newErrors.phoneNumber = "Please enter a valid phone number (10-15 digits).";
      }
    }

    // Query validation
    if (!formData.query.trim()) {
      newErrors.query = "Query is required.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    // Validate the full form before submitting
    if (!validateForm()) return; // Stop submission if invalid

    setIsSubmitting(true)

    try {
      let response;
      response = await endUserServices.AddQuery(formData);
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
                      {/* <Link className="btn btn-outline-dark btn-sm rounded-circle" href="https://www.facebook.com/soluzioneinc/"><FaFacebookF /></Link>
                      <Link className="btn btn-outline-dark btn-sm rounded-circle" href="https://www.instagram.com/__soluzione__/"><FaInstagram /></Link>
                      <Link className="btn btn-outline-dark btn-sm rounded-circle" href="https://x.com/soluzioneit"><FaTwitter /></Link> */}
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
              <h2 className="mb-3">Let’s Talk — We’d Love to Hear From You</h2>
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
                        maxLength={15}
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
                        className="form-control rounded-3 shadow-sm bg-light border-0"
                        value={formData.subject}
                        onChange={handleChange}
                      />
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