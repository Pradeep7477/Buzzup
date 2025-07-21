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
} from 'react-icons/fa';

interface FeatureProps {
  business: {
    featuresId: string[];
  };
}

// Define a mapping between feature IDs and their respective icon + label
const featureIconMap: Record<string, { icon: any; title: string }> = {
  'outdoor-seating': { icon: FaCouch, title: 'Outdoor Seating' },
  'free-wifi': { icon: FaWifi, title: 'Free WiFi' },
  'wheelchair-accessible': { icon: FaWheelchair, title: 'Wheelchair Accessible' },
  'live-music': { icon: FaMusic, title: 'Live Music' },
  'premium-wines': { icon: FaWineBottle, title: 'Premium Wines' },
  'home-delivery': { icon: FaTruck, title: 'Home Delivery' },
  'in-store-pickup': { icon: FaStore, title: 'In-Store Pickup' },
  'card-payments': { icon: FaCreditCard, title: 'Card Payments' },
  'imported-whiskey': { icon: FaGlassWhiskey, title: 'Imported Whiskey' },
  'best-offers': { icon: FaTags, title: 'Best Offers' },
};

const BusinessFeature: React.FC<FeatureProps> = ({ business }) => {
  if (!business?.featuresId?.length) return null;
debugger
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
                {business.featuresId.map((featureId, index) => {
                  const item = featureIconMap[featureId];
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
