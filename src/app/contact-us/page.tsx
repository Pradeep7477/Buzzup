import React from 'react'
import Link from 'next/link'
import {
  FaBriefcase, FaDribbble, FaFacebookF, FaGlobe, FaHeadset,
  FaInstagram, FaPaperPlane, FaTwitter
} from 'react-icons/fa6'

import NavbarLight from '../components/navbar/navbar-light'
import FooterTop from '../components/footer-top'
import Footer from '../components/footer/footer'
import BackToTop from '../components/back-to-top'

export default function ContactUs() {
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
          <p className="lead mt-3 mb-0 text-white">We’re here to answer your questions and help you get started.</p>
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
                    Pradeep.s@solzit.com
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
                    <p>Let’s connect via social media</p>
                    <div className="d-flex justify-content-center gap-2">
                      <Link className="btn btn-outline-dark btn-sm rounded-circle" href="#"><FaFacebookF /></Link>
                      <Link className="btn btn-outline-dark btn-sm rounded-circle" href="#"><FaInstagram /></Link>
                      <Link className="btn btn-outline-dark btn-sm rounded-circle" href="#"><FaTwitter /></Link>
                      <Link className="btn btn-outline-dark btn-sm rounded-circle" href="#"><FaDribbble /></Link>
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
              <h2 className="mb-3">Drop Us a Line</h2>
              <p className="text-muted mb-4">Get in touch via form below and we will reply as soon as we can.</p>

              <form>
                <div className="row g-3">
                  {[
                    { label: 'Your Name', type: 'text' },
                    { label: 'Email ID', type: 'email' },
                    { label: 'Phone No.', type: 'text' },
                    { label: 'Subject', type: 'text' }
                  ].map((field, i) => (
                    <div className="col-md-6" key={i}>
                      <div className="form-group">
                        <label className="form-label">{field.label}</label>
                        <input type={field.type} className="form-control rounded-3 shadow-sm bg-light border-0" />
                      </div>
                    </div>
                  ))}

                  <div className="col-12">
                    <label className="form-label">Your Query</label>
                    <textarea className="form-control rounded-3 shadow-sm bg-light border-0" rows={5}></textarea>
                  </div>

                  <div className="col-12">
                    <button type="button" className="btn btn-primary d-flex align-items-center gap-2">
                      Send Message <FaPaperPlane />
                    </button>
                  </div>

                  {/* Success Message */}
                  {/* <div className="col-12">
                    <div className="alert alert-success mt-3 mb-0" role="alert">
                      Message Sent Successfully to Solzit. We’ll get back to you soon.
                    </div>
                  </div> */}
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
  );
}
