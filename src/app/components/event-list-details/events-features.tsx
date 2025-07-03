'use client'
import React from 'react'
import Link from 'next/link'

// Import only needed icons
import {
  FaGlassCheers,
  FaMusic,
  FaUserFriends,
  FaCouch,
  FaBeer,
  FaUmbrellaBeach,
  FaBell,
  FaCocktail,
  FaStar,
  FaParking,
  FaWifi,
  FaPlug
} from 'react-icons/fa'
import { FaMaskVentilator } from 'react-icons/fa6'

export default function EventFeatures() {
  const features = [
    { icon: FaGlassCheers, title: 'Welcome Drinks' },
    { icon: FaMusic, title: 'Live DJ' },
    { icon: FaUserFriends, title: 'VIP Lounge Access' },
    { icon: FaCouch, title: 'Reserved Seating' },
    { icon: FaBeer, title: 'Unlimited Bar Access' },
    { icon: FaUmbrellaBeach, title: 'Rooftop Ambience' },
    { icon: FaBell, title: 'Event Alerts' },
    { icon: FaCocktail, title: 'Signature Cocktails' },
    { icon: FaStar, title: 'Celebrity Appearances' },
    { icon: FaParking, title: 'Free Parking' },

    // 🔐 Security Features
    { icon: FaUserFriends, title: 'On-Site Security' },
    { icon: FaBell, title: 'Emergency Exits' },
    { icon: FaMaskVentilator, title: 'First Aid Available' },
    { icon: FaWifi, title: 'CCTV Surveillance' },
    { icon: FaPlug, title: 'ID Check Required' }
  ]

  return (
    <div className="listingSingleblock mb-4" id="features">
      <div className="SingleblockHeader">
        <Link
          data-bs-toggle="collapse"
          data-parent="#feature"
          data-bs-target="#feature"
          aria-controls="feature"
          href="#"
          aria-expanded="false"
          className="collapsed"
        >
          <h4 className="listingcollapseTitle">Features & Safety</h4>
        </Link>
      </div>

      <div id="feature" className="panel-collapse collapse show">
        <div className="card-body p-4 pt-2">
          <div className="interioramenities-block">
            <div className="interioramenities-body">
              <div className="row align-items-start justify-content-start g-3">
                {features.map((item, index) => {
                  const Icon = item.icon
                  return (
                    <div
                      className="col-xl-4 col-lg-4 col-md-4 col-sm-6"
                      key={index}
                    >
                      <div className="d-flex align-items-center">
                        <Icon className="text-primary me-2" />
                        {item.title}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
