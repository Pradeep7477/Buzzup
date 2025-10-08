import React from "react";
import Link from "next/link";
import Image from "next/image";
import { BsCheckCircle } from "react-icons/bs";

export default function  JoinBuzzUpp() {
  return (
    <section className="pt-0">
      <div className="container">
        <div className="row align-items-center justify-content-between g-4">
          
          {/* Left Side Image */}
          <div className="col-xl-5 col-lg-5 col-md-6">
            <Image
              src="/img/buzzupp-process.png"
              width={0}
              height={0}
              sizes="100vw"
              style={{ width: "100%", height: "100%" }}
              className="img-fluid rounded-3 shadow"
              alt="BuzzUpp Process"
            />
          </div>

          {/* Right Side Content */}
          <div className="col-xl-6 col-lg-6 col-md-6">
            <div className="workingCaption">
              
              {/* Heading */}
              <div className="workingDescribe mb-4">
                <h3 className="fw-semibold lh-base">
                  Get Listed in <span className="text-primary">Minutes</span>
                </h3>
                <p className="lead text-muted">
                  A few quick steps to join the buzz.
                </p>
              </div>

              {/* Steps */}
              <div className="d-block availableFeatures mb-4">
                <div className="d-flex flex-column gap-4">
                  
                  {/* Step 1 */}
                  <div className="d-flex align-items-start gap-3">
                    <span className="square--30 circle bg-light-success text-success mt-1">
                      <BsCheckCircle />
                    </span>
                    <div>
                      <h6 className="mb-1 fw-semibold">1. Select “Add Business”</h6>
                      <p className="m-0 text-muted">
                        Go to the menu and choose whether you want to register a bar,
                        pub, brewery, liquor store, or event.
                      </p>
                    </div>
                  </div>

                  {/* Step 2 */}
                  <div className="d-flex align-items-start gap-3">
                    <span className="square--30 circle bg-light-success text-success mt-1">
                      <BsCheckCircle />
                    </span>
                    <div>
                      <h6 className="mb-1 fw-semibold">2. Fill in Your Details</h6>
                      <p className="m-0 text-muted">
                        Enter your venue name, timings, location, contact info, and
                        upload menus, photos, and specialties.
                      </p>
                    </div>
                  </div>

                  {/* Step 3 */}
                  <div className="d-flex align-items-start gap-3">
                    <span className="square--30 circle bg-light-success text-success mt-1">
                      <BsCheckCircle />
                    </span>
                    <div>
                      <h6 className="mb-1 fw-semibold">3. Submit for Verification</h6>
                      <p className="m-0 text-muted">
                        Once you submit, our team reviews and verifies your details to
                        keep listings trusted and authentic.
                      </p>
                    </div>
                  </div>

                  {/* Step 4 */}
                  <div className="d-flex align-items-start gap-3">
                    <span className="square--30 circle bg-light-success text-success mt-1">
                      <BsCheckCircle />
                    </span>
                    <div>
                      <h6 className="mb-1 fw-semibold">4. Go Live on BuzzUpp</h6>
                      <p className="m-0 text-muted">
                        After approval, your profile appears on BuzzUpp — ready to be
                        discovered by nearby buzz lovers.
                      </p>
                    </div>
                  </div>

                </div>
              </div>

              {/* CTA */}
              <div className="workingVideo">
                <div className="workingVideobox">
                  <Link
                    href="/new-business-register"
                    className="btn btn-light-primary rounded-pill px-5 fw-semibold"
                  >
                    Get Started Today
                  </Link>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
