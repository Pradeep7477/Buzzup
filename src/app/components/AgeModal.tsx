'use client';
import React, { useEffect, useState } from 'react';
import { Modal, Button, Form, Row, Col } from 'react-bootstrap';
 
export default function AgeModal() {
  const [show, setShow] = useState(false);
  const [dob, setDob] = useState({ day: '', month: '', year: '' });
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [isChecked, setIsChecked] = useState(false);
 
  useEffect(() => {
    const isVerified = localStorage.getItem('ageVerified');
    if (!isVerified) {
      setShow(true);
    }
  }, []);
 
  const isValidEmail = (email: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
 
  const isValidMobile = (mobile: string) =>
    /^[0-9]{10}$/.test(mobile); // 10-digit number only
 
  const isValidAge = () => {
    const { day, month, year } = dob;
    if (!day || !month || !year) return false;
    const birthDate = new Date(`${year}-${month}-${day}`);
    const today = new Date();
    const age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    return age > 18 || (age === 18 && m >= 0 && today.getDate() >= birthDate.getDate());
  };
 
  const handleEnter = () => {
    if (!name.trim()) return alert('Please enter your name.');
    if (!email || !isValidEmail(email)) return alert('Please enter a valid email address.');
    if (!isValidMobile(mobile)) return alert('Please enter a valid 10-digit mobile number.');
    if (!dob.day || !dob.month || !dob.year) return alert('Please complete your date of birth.');
    if (!isChecked) return alert('Please confirm your age.');
    if (!isValidAge()) return alert('You must be at least 18 years old.');
 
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
        },
        (error) => {
          alert("Location access denied or unavailable.");
          setShow(false);
        }
      );
    } else {
      alert("Geolocation is not supported by your browser.");
      setShow(false);
    }
  };
 
  const handleExit = () => {
    window.location.href = 'https://www.google.com';
  };
 
  const inputStyle: React.CSSProperties = {
    border: '1px solid black',
    borderRadius: '0.5rem',
    backgroundColor: '#fff',
    color: '#000',
  };
 
 
  return (
    <Modal show={show} backdrop={true} keyboard={false} centered dialogClassName="modal-lg">
      <div className="p-0" style={{ background: '#fff', borderRadius: '1rem' }}>
        <Modal.Body className="text-center p-4">
          <h3 className="fw-bold mb-2 text-dark">Age Verification</h3>
          <p className="mb-0 text-secondary">
            You must be 18 years or older to access this site.
          </p>
 
          <Form.Group className="mb-3 text-start">
            <Form.Label className="text-muted small">Full Name</Form.Label>
            <Form.Control
              type="text"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className='ageModel-InputCss'
            />
          </Form.Group>
 
          <Row className="mb-3">
            <Col>
              <Form.Label className="text-start d-block text-muted small">Day</Form.Label>
              <Form.Control
                type="text"
                placeholder="DD"
                maxLength={2}
                value={dob.day}
                onChange={(e) => setDob({ ...dob, day: e.target.value })}
                className='ageModel-InputCss'
              />
            </Col>
            <Col>
              <Form.Label className="text-start d-block text-muted small">Month</Form.Label>
              <Form.Control
                type="text"
                placeholder="MM"
                maxLength={2}
                value={dob.month}
                onChange={(e) => setDob({ ...dob, month: e.target.value })}
                className='ageModel-InputCss'
              />
            </Col>
            <Col>
              <Form.Label className="text-start d-block text-muted small">Year</Form.Label>
              <Form.Control
                type="text"
                placeholder="YYYY"
                maxLength={4}
                value={dob.year}
                onChange={(e) => setDob({ ...dob, year: e.target.value })}
                className='ageModel-InputCss'
              />
            </Col>
          </Row>
          <Row className="mb-3">
            <Col xs={12} md={6}>
              <Form.Group className="text-start">
                <Form.Label className="text-muted small">Email</Form.Label>
                <Form.Control
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className='ageModel-InputCss'
                />
              </Form.Group>
            </Col>
 
            <Col xs={12} md={6}>
              <Form.Group className="text-start mt-3 mt-md-0">
                <Form.Label className="text-muted small">Mobile Number</Form.Label>
                <Form.Control
                  type="tel"
                  placeholder="10-digit mobile"
                  maxLength={10}
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  className='ageModel-InputCss'
                />
              </Form.Group>
            </Col>
          </Row>
 
 
          <Form.Check
            type="checkbox"
            label="I confirm that I am over 18 years old."
            checked={isChecked}
            onChange={(e) => setIsChecked(e.target.checked)}
            className="mb-2 text-start text-muted"
          />
 
          <div className="d-flex justify-content-between mt-2">
            <Button variant="outline-secondary" onClick={handleExit}>
              Exit
            </Button>
            <Button variant="primary" onClick={handleEnter}>
              Submit
            </Button>
          </div>
 
          <div className="mt-2">
            <a href="/business-login" className="small text-primary">
              Login as Business User
            </a>
          </div>
        </Modal.Body>
      </div>
    </Modal>
  );
}