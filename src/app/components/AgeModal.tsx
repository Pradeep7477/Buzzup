'use client';
import React, { useEffect, useState } from 'react';
import { Modal, Button, Form, Row, Col, Spinner } from 'react-bootstrap';
import authServices from '../services/auth-services';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Swal from 'sweetalert2';
import SweetAlertService from '../services/SweetAlertService';
import Image from 'next/image';

export default function AgeModal() {
  const [show, setShow] = useState(false);
  const [dob, setDob] = useState('');
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [isChecked, setIsChecked] = useState(false);
  const [loading, setLoading] = useState(false);

  const [errors, setErrors] = useState({
    name: '',
    email: '',
    mobile: '',
    dob: '',
    isChecked: ''
  });

  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const isVerified = localStorage.getItem('ageVerified');
    if (!isVerified) {
      setShow(true);
    }
  }, []);

  const isValidName = (name: string) =>
    /^[A-Za-z\s]+$/.test(name.trim()); // allows only letters and spaces
  const isValidEmail = (email: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const isValidMobile = (mobile: string) =>
    /^[0-9]{10}$/.test(mobile);

  const isValidAge = () => {
    if (!dob) return false;
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age >= 18;
  };

  const validateFields = () => {
    const newErrors: any = {};

    if (!name.trim()) newErrors.name = 'Please enter your name.';
    else if (!isValidName(name)) newErrors.name = 'Name must contain only letters and spaces.';
    if (!email || !isValidEmail(email)) newErrors.email = 'Please enter a valid email.';
    if (!isValidMobile(mobile)) newErrors.mobile = 'Please enter a valid 10-digit mobile number.';
    if (!dob) newErrors.dob = 'Please enter your date of birth.';
    else if (!isValidAge()) newErrors.dob = 'You must be at least 18 years old.';
    if (!isChecked) newErrors.isChecked = 'You must confirm your age.';

    return newErrors;
  };

  const handleEnter = async () => {
    setSubmitted(true);
    const validationErrors = validateFields();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    const payload = {
      firstName: name.trim().split(' ')[0] || name,
      lastName: name.trim().split(' ').slice(1).join(' ') || 'NA',
      dateOfBirth: new Date(dob).toISOString(),
      email,
      phoneNumber: mobile,
    };

    setLoading(true);

    try {
      const response = await authServices.ageVerification(payload);
      console.log('Age Verification Success:', response);

      // toast.success('Age verified successfully!');
      SweetAlertService.success({
        message: response?.messageDetail?.message || 'Age verified successfully!',
      });


      localStorage.setItem('ageVerified', 'true');
      localStorage.setItem('userEmail', email);
      localStorage.setItem('userName', name);
      localStorage.setItem('userMobile', mobile);

      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            const { latitude, longitude } = position.coords;
            localStorage.setItem('userLat', latitude.toString());
            localStorage.setItem('userLng', longitude.toString());
            setShow(false);
            setLoading(false);
          },
          (error) => {
            // toast.warn('Location access denied or unavailable.');

            SweetAlertService.info({
              message: 'Location access denied or unavailable.',
            });
            setShow(false);
            setLoading(false);
          }
        );
      } else {
        SweetAlertService.info({
          message: 'Geolocation is not supported by your browser.',
        });
        setShow(false);
        setLoading(false);
      }
    } catch (err) {
      SweetAlertService.error('Failed to verify age. Please try again later.');
      setLoading(false);
    }
  };

  const handleFieldChange = (field: string, value: string | boolean) => {
    if (field === 'name') setName(value as string);
    if (field === 'email') setEmail(value as string);
    if (field === 'mobile') setMobile(value as string);
    if (field === 'dob') setDob(value as string);
    if (field === 'isChecked') setIsChecked(value as boolean);

    if (submitted) {
      const newErrors = validateFields();
      setErrors(newErrors);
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
              <Button variant="primary btn-sm rounded-pill w-100" onClick={handleEnter} disabled={loading}>
                {loading ? (
                  <>
                    <Spinner animation="border" size="sm" className="me-2" />
                    Verifying...
                  </>
                ) : (
                  'Yes, I am'
                )}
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
