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
  'Live Music': { icon: FaMusic, title: 'Live Music' },
  'Outdoor Seating': { icon: FaCouch, title: 'Outdoor Seating' },
  'Free WiFi': { icon: FaWifi, title: 'Free WiFi' },
  'Wheelchair Accessible': { icon: FaWheelchair, title: 'Wheelchair Accessible' },
  'Premium Wines': { icon: FaWineBottle, title: 'Premium Wines' },
  'Home Delivery': { icon: FaTruck, title: 'Home Delivery' },
  'In-Store Pickup': { icon: FaStore, title: 'In-Store Pickup' },
  'Card Payments': { icon: FaCreditCard, title: 'Card Payments' },
  'Imported Whiskey': { icon: FaGlassWhiskey, title: 'Imported Whiskey' },
  'Best Offers': { icon: FaTags, title: 'Best Offers' },
  'Happy Hour': { icon: FaBeer, title: 'Happy Hour' },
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
