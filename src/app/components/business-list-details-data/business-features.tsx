import React from 'react';
import Link from 'next/link';

import {
  FaWineBottle,
  FaBeer,
  FaGlassWhiskey,
  FaShoppingCart,
  FaTags,
  FaTruck,
  FaStore,
  FaWifi,
  FaMusic,
  FaCouch,
  FaCreditCard,
  FaWheelchair,
  FaBell,
  FaShieldAlt,
  FaIdCard,
  FaVideo,
  FaMedkit,
  FaSignOutAlt,
  
} from 'react-icons/fa';

import { FaStar } from 'react-icons/fa';

interface Feature {
  featureId: string;
  featureName: string;
}

interface FeatureProps {
  business: {
    features: Feature[];
  };
}

// Map using featureName instead of featureId
const featureIconMap: Record<string, { icon: any; title: string }> = {
  'Welcome Drinks': { icon: FaBeer, title: 'Welcome Drinks' },
  'Live DJ': { icon: FaMusic, title: 'Live DJ' },
  'VIP Lounge Access': { icon: FaCouch, title: 'VIP Lounge Access' },
  'Reserved Seating': { icon: FaCouch, title: 'Reserved Seating' },
  'Unlimited Bar Access': { icon: FaWineBottle, title: 'Unlimited Bar Access' },
  'Rooftop Ambience': { icon: FaStore, title: 'Rooftop Ambience' },
  'Event Alerts': { icon: FaBell, title: 'Event Alerts' }, // needs import
  'Signature Cocktails': { icon: FaGlassWhiskey, title: 'Signature Cocktails' },
  'Free Parking': { icon: FaTruck, title: 'Free Parking' }, // closest match
  'On-Site Security': { icon: FaShieldAlt, title: 'On-Site Security' }, // needs import
  'Emergency Exits': { icon: FaSignOutAlt, title: 'Emergency Exits' }, // needs import
  'First Aid Available': { icon: FaMedkit, title: 'First Aid Available' }, // needs import
  'CCTV Surveillance': { icon: FaVideo, title: 'CCTV Surveillance' }, // needs import
  'ID Check Required': { icon: FaIdCard, title: 'ID Check Required' }, // needs import
  'Celebrity Appearances': { icon: FaStore, title: 'Celebrity Appearances' }, // needs import
};




const BusinessFeature: React.FC<FeatureProps> = ({ business }) => {
  if (!business?.features?.length) return null;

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
          <h4 className="listingcollapseTitle">Features</h4>
        </Link>
      </div>

      <div id="feature" className="panel-collapse collapse show">
        <div className="card-body p-4 pt-2">
          <div className="interioramenities-block">
            <div className="interioramenities-body">
              <div className="row align-items-start justify-content-start g-3">
                {business.features.map((feature, index) => {
                  const item = featureIconMap[feature.featureName];
                  if (!item) return null;

                  const Icon = item.icon;
                  return (
                    <div className="col-xl-4 col-lg-4 col-md-4 col-sm-6" key={index}>
                      <div className="d-flex align-items-center">
                        <Icon className="text-primary me-2" />
                        {item.title}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusinessFeature;
