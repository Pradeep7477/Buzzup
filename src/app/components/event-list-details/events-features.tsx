'use client'
import React from 'react'
import Link from 'next/link'

// Import icons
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

// Props type
interface Props {
  features: { featureId: string; featureName: string }[]
}

// Icon map (You can extend this as needed)
const featureIconMap: { [key: string]: any } = {
  'Welcome Drinks': FaGlassCheers,
  'Live Music & DJ': FaMusic,
  'VIP Lounge Access': FaUserFriends,
  'Reserved Seating': FaCouch,
  'Unlimited Bar Access': FaBeer,
  'Rooftop Ambience': FaUmbrellaBeach,
  'Event Alerts': FaBell,
  'Signature Cocktails': FaCocktail,
  'Celebrity Appearances': FaStar,
  'Free Parking': FaParking,
  'On-Site Security': FaUserFriends,
  'Emergency Exits': FaBell,
  'First Aid Available': FaMaskVentilator,
  'CCTV Surveillance': FaWifi,
  'ID Check Required': FaPlug
}

export default function EventFeatures({ features }: Props) {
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
                {features?.map((item, index) => {
                  const Icon = featureIconMap[item.featureName] || FaStar // Default icon
                  return (
                    <div
                      className="col-xl-4 col-lg-4 col-md-4 col-sm-6"
                      key={item.featureId || index}
                    >
                      <div className="d-flex align-items-center">
                        <Icon className="text-primary me-2" />
                        {item.featureName}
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
