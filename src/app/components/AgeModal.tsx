'use client';
import React, { useEffect, useState } from 'react';
import { Modal, Button, Form, Row, Col, Spinner } from 'react-bootstrap';
import authServices, { ageVerification } from '../services/auth-services';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Swal from 'sweetalert2';
import SweetAlertService from '../services/SweetAlertService';
import Image from 'next/image';
import cookie from 'js-cookie';
import moment from 'moment';

export default function AgeModal() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const isVerified = cookie.get('ageVerification');
    if (isVerified !== 'true') {
      setShow(true);
    }
  }, []);

  

  const handleEnter = async () => {
    let expirationDate = moment().add( 7 , 'days').toDate();
    console.log(expirationDate)
    cookie.set('ageVerification', 'true', { expires : expirationDate});
    console.log(navigator.geolocation, navigator)
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            const { latitude, longitude } = position.coords;
            localStorage.setItem('userLat', latitude.toString());
            localStorage.setItem('userLng', longitude.toString());
            setShow(false);
          },
          (error) => {
            // toast.warn('Location access denied or unavailable.');

            SweetAlertService.info({
              message: 'Location access denied or unavailable.',
            });
            setShow(false);
          }
        );
      } else {
        SweetAlertService.info({
          message: 'Geolocation is not supported by your browser.',
        });
        setShow(false);
      }
  };


  const handleExit = () => {
    window.location.href = 'https://www.google.com';
  };

  return (
    <>
      {/* <ToastContainer position="top-center" autoClose={3000} /> */}
      <Modal show={show} backdrop="static" keyboard={false} centered dialogClassName="modal-lg age-modal">
        <div className='gradient-bg' style={{ height: '600px', width: '900px', borderRadius: '20px' }}>
        <div className="p-2 bg-dark" style={{ height: '350px', width: '350px', borderRadius: '20px' }}>
          <Modal.Body className="text-center p-4">
            <Image
                                                                    src='/img/logo-chug.jpeg'
                                                                    width={200}
                                                                    height={200}
                                                                    className="img-fluid rounded-circle border border-5 border-light mb-4"
                                                                    style={{marginTop: '-45%'}}
                                                                    alt="Avatar"
                                                                />
            <h3 className="fw-bold mb-3 text-white">Age Verification</h3>
            <p className="mb-3 text-white">
             Are you of legal drinking age in your country?
            </p>

            {/* <Row className="mb-3">
              <Col xs={12} md={6}>
                <Form.Group className="text-start">
                  <Form.Label className="text-muted small">
                    Full Name <span className="text-danger">*</span>
                  </Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => handleFieldChange('name', e.target.value)}
                    onKeyDown={(e) => {
                      const key = e.key;
                      if (!/^[a-zA-Z\s]$/.test(key) && key !== 'Backspace' && key !== 'Tab') {
                        e.preventDefault();
                      }
                    }}
                    isInvalid={!!errors.name}
                    className="ageModel-InputCss"
                  />

                  <Form.Control.Feedback type="invalid">{errors.name}</Form.Control.Feedback>
                </Form.Group>
              </Col>

              <Col xs={12} md={6}>
                <Form.Group className="text-start mt-3 mt-md-0">
                  <Form.Label className="text-muted small">
                    Date of Birth <span className="text-danger">*</span>
                  </Form.Label>
                  <Form.Control
                    type="date"
                    value={dob}
                    onChange={(e) => handleFieldChange('dob', e.target.value)}
                    isInvalid={!!errors.dob}
                    className='ageModel-InputCss'
                  />
                  <Form.Control.Feedback type="invalid">{errors.dob}</Form.Control.Feedback>
                </Form.Group>
              </Col>
            </Row>

            <Row className="mb-3">
              <Col xs={12} md={6}>
                <Form.Group className="text-start">
                  <Form.Label className="text-muted small">
                    Email <span className="text-danger">*</span>
                  </Form.Label>
                  <Form.Control
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    isInvalid={!!errors.email}
                    className='ageModel-InputCss'
                  />
                  <Form.Control.Feedback type="invalid">{errors.email}</Form.Control.Feedback>
                </Form.Group>
              </Col>

              <Col xs={12} md={6}>
                <Form.Group className="text-start mt-3 mt-md-0">
                  <Form.Label className="text-muted small">
                    Mobile Number <span className="text-danger">*</span>
                  </Form.Label>
                  <Form.Control
                    type="tel"
                    placeholder="10-digit mobile"
                    maxLength={10}
                    value={mobile}
                    onChange={(e) => handleFieldChange('mobile', e.target.value)}
                    isInvalid={!!errors.mobile}
                    className='ageModel-InputCss'
                  />
                  <Form.Control.Feedback type="invalid">{errors.mobile}</Form.Control.Feedback>
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className="text-start">
              <Form.Check
                type="checkbox"
                label={<><span className="text-danger">*</span> I confirm that I am over 18 years old.</>}
                checked={isChecked}
                onChange={(e) => handleFieldChange('isChecked', e.target.checked)}
                isInvalid={!!errors.isChecked}
                className="mb-2 text-muted"
              />
              {errors.isChecked && (
                <div className="text-danger small ms-1">{errors.isChecked}</div>
              )}
            </Form.Group> */}

            <div className="d-flex justify-content-between mt-2 gap-3 px-3">
              <Button variant="outline-light btn-sm rounded-pill w-100" onClick={handleExit}>
                No, I'm Not
              </Button>
              <Button variant="primary btn-sm rounded-pill w-100" onClick={handleEnter}>
                  Yes, I am
              </Button>
            </div>

            {/* <div className="mt-2">
              <a href="/business-login" className="small text-primary">
                Login as Business User
              </a>
            </div> */}
          </Modal.Body>
        </div>
        </div>
      </Modal>
    </>
  );
}
