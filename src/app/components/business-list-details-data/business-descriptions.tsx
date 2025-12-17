import React from 'react';
import Link from 'next/link';

interface DescriptionsProps {
  business: any; // You can replace `any` with a proper type later
}

const BusinessDescriptions: React.FC<DescriptionsProps> = ({ business }) => {
  return (
    <div className="listingSingleblock mb-4" id="descriptions">
      <div className="SingleblockHeader">
        <Link
          data-bs-toggle="collapse"
          data-parent="#description"
          data-bs-target="#description"
          aria-controls="description"
          href="#"
          aria-expanded="false"
          className="collapsed"
        >
          <h4 className="listingcollapseTitle">Description</h4>
        </Link>
      </div>

      <div id="description" className="panel-collapse collapse show">
        <div className="card-body p-4 pt-2">
          <p>{business?.about}</p>
        </div>
        {!business.isClaimed && (
          <div className="d-flex  m-2">
            <Link
              href={{
                pathname: '/claim-business',
                query: {
                  businessName: business.name,
                  businessId: business.id
                }
              }}
              className="btn px-4 btn-primary fw-medium d-flex align-items-center"
              style={{
                borderRadius: '50px',
                textDecoration: 'none',
                transition: 'all 0.3s ease',
                height: '40px',
              }}
            >
              Claim Ownership
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default BusinessDescriptions;
