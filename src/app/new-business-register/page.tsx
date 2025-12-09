import React from "react";
import Link from "next/link";
import Image from "next/image";
import FooterTop from "../components/footer-top";
import Footer from "../components/footer/footer";
import BackToTop from "../components/back-to-top";
import { FaGlassCheers, FaStore, FaMusic } from "react-icons/fa";
import { MdOutlineSupportAgent } from "react-icons/md";
import NavbarLight from "../components/navbar/navbar-light";
import HowItsWork from "../components/how-its-work";
import WorkingProcessTwo from "../components/working-process-two";

export default function PartnerWithUs() {
  return (
    <>
      <NavbarLight />
      <div
        className="image-cover hero-header full-height position-relative"
        data-overlay="6"
      >
        <video
          autoPlay
          loop
          muted
          playsInline
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            zIndex: 0,
          }}
        >
          <source src="/img/Web-video chugcart.mp4" />
        </video>
        <div className="container text-center py-5">
          <h1 className="display-4 fw-bold text-white">Partner with BuzzUpp</h1>
          <p className="lead mb-4 text-white">
            Get trending updates on Liquor, Clubs & Events in your city.
          </p>
          <p className="fs-6 text-white">
            Trending Now: Bars, Booze & Best Store – Explore the pulse of the
            party with top-rated bars, bold booze, and must-visit stores.
          </p>

          <div className="d-flex flex-wrap justify-content-center gap-3 mt-4">
            <Link
              href="/add-new-business"
              className="btn btn-m btn-primary rounded-pill shadow"
            >
              Register Your Business
            </Link>

            <Link
              href="/register-new-event"
              className="btn btn-m btn-primary rounded-pill shadow"
            >
              Register Your Event
            </Link>

            {/* <Link
              href="/claim-business"
              className="btn btn-m btn-primary rounded-pill shadow"
            >
              Claim Your Business
            </Link> */}
          </div>

        </div>


      </div>
      <section className="light-top-gredient">
        <div className="container">
          <div className="row align-items-center justify-content-center">
            <div className="col-xl-7 col-lg-8 col-md-11 col-sm-12">
              <div className="secHeading-wrap text-center">
                <h3 className="sectionHeading">
                  How BuzzUpp <span className="text-primary">Works?</span>
                </h3>
                <p className="text-muted">
                  Find verified nightlife spots, explore offers, and book your perfect buzz in just 3 steps.
                </p>
              </div>
            </div>
          </div>
          <HowItsWork />
        </div>
      </section>

      <WorkingProcessTwo />
      {/* Get Started Section */}
      <section className="bg-light py-5">
        <div className="container text-center">
          <h2 className="fw-bold mb-4">Get Started – It only takes 10 minutes</h2>
          <p className="text-muted mb-5">
            Please keep these documents ready for a smooth sign-up
          </p>
          <div className="row g-4 justify-content-center">
            {[
              "Business License / Liquor Permit",
              "PAN / GST Number",
              "Bank Account Details",
              "Business Images (Store / Club / Event)",
            ].map((item, i) => (
              <div className="col-lg-3 col-md-6" key={i}>
                <div className="card shadow-sm rounded-4 h-100">
                  <div className="card-body text-center">
                    <span className="badge bg-success p-2 mb-3 rounded-circle">
                      ✓
                    </span>
                    <h6 className="fw-semibold">{item}</h6>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Partner Section */}
      <section className="py-5">
        <div className="container text-center">
          <h2 className="fw-bold mb-5">Why Partner with BuzzUpp?</h2>
          <div className="row g-4">
            <div className="col-md-4">
              <FaGlassCheers size={40} className="text-primary mb-3" />
              <h5>Attract Party Lovers</h5>
              <p className="text-muted">
                Reach thousands looking for the best nightlife, booze & events.
              </p>
            </div>
            <div className="col-md-4">
              <FaStore size={40} className="text-primary mb-3" />
              <h5>Boost Your Business</h5>
              <p className="text-muted">
                Get your bar, store, or club featured on trending city lists.
              </p>
            </div>
            <div className="col-md-4">
              <MdOutlineSupportAgent size={40} className="text-primary mb-3" />
              <h5>Onboarding Support</h5>
              <p className="text-muted">
                Dedicated support team to guide you through every step.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="bg-light py-5">
        <div className="container">
          <h2 className="fw-bold text-center mb-5">Success Stories</h2>
          <div className="row g-4">
            {[
              {
                name: "Arjun Mehta",
                role: "Owner - SkyHigh Bar, Mumbai",
                text: "BuzzUpp helped us become the go-to party spot in Mumbai. The exposure boosted our sales and footfall by 70%.",
              },
              {
                name: "Ritika Sharma",
                role: "Manager - LiquorLand, Delhi",
                text: "Our liquor store gained massive visibility. BuzzUpp’s trending section got us thousands of new customers.",
              },
              {
                name: "Vivek Nair",
                role: "Owner - Club Vibe, Bangalore",
                text: "Thanks to BuzzUpp, our events are always house-full. The platform connects us directly to the party crowd.",
              },
            ].map((story, i) => (
              <div className="col-md-4" key={i}>
                <div className="card shadow-sm h-100 rounded-4">
                  <div className="card-body">
                    <p className="fst-italic">"{story.text}"</p>
                    <h6 className="fw-bold mt-3">{story.name}</h6>
                    <small className="text-muted">{story.role}</small>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-5">
        <div className="container">
          <h2 className="fw-bold text-center mb-5">Frequently Asked Questions</h2>
          <div className="accordion" id="faqAccordion">
            {[
              {
                q: "How do I register my business on BuzzUpp?",
                a: "Click on 'Register Your Business', fill out your details, upload documents, and our team will verify you.",
              },
              {
                q: "Is there a commission fee?",
                a: "We offer a 0% commission for the first month for new partners in select cities.",
              },
              {
                q: "What types of businesses can join?",
                a: "Bars, liquor stores, clubs, and event organizers are welcome on BuzzUpp.",
              },
            ].map((faq, i) => (
              <div className="accordion-item" key={i}>
                <h2 className="accordion-header" id={`heading${i}`}>
                  <button
                    className="accordion-button collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target={`#collapse${i}`}
                  >
                    {faq.q}
                  </button>
                </h2>
                <div
                  id={`collapse${i}`}
                  className="accordion-collapse collapse"
                  data-bs-parent="#faqAccordion"
                >
                  <div className="accordion-body">{faq.a}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <BackToTop />
    </>
  );
}
