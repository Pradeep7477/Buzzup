import React from 'react'
import Link from 'next/link'
import { FaWineBottle, FaBeer, FaGlassWhiskey, FaShoppingCart, FaTags, FaRegClock, FaWineGlassAlt, FaCocktail } from "react-icons/fa";

export default function BusinessPricingTwo() {

const data = [
  { icon: FaWineBottle, name: 'House Wine (Glass)', price: '₹200-400' },
  { icon: FaWineBottle, name: 'Premium Wine (Bottle)', price: '₹1,200-5,000' },
  { icon: FaBeer, name: 'Domestic Beer', price: '₹150-250' },
  { icon: FaBeer, name: 'Craft Beer', price: '₹350-600' },
  { icon: FaGlassWhiskey, name: 'Indian Whiskey', price: '₹120-300' },
  { icon: FaGlassWhiskey, name: 'Scotch', price: '₹350-1,500' },
  { icon: FaCocktail, name: 'Cocktails', price: '₹350-800' },
  { icon: FaRegClock, name: 'Happy Hour (5-7PM)', price: '20% Off' },
  { icon: FaTags, name: 'Weekend Specials', price: 'BOGO' },
  { icon: FaShoppingCart, name: 'Online Order', price: '10% Off' },
  { icon: FaWineGlassAlt, name: 'Wine Tasting', price: '₹999' },
  { icon: FaTags, name: 'Loyalty Points', price: 'Earn Rewards' },
];

  return (
    <div className="listingSingleblock mb-4" id="pricingss">
      <div className="SingleblockHeader">
        <Link data-bs-toggle="collapse" data-parent="#pricing" data-bs-target="#pricing" aria-controls="pricing" href="#" aria-expanded="false" className="collapsed">
          <h4 className="listingcollapseTitle">Urban Liquors Menu</h4>
        </Link>
      </div>
      
      <div id="pricing" className="panel-collapse collapse show">
        <div className="card-body p-3">
          <div className="row g-2">
            {data.map((item,index) => {
              let Icon = item.icon;
              return (
                <div className="col-lg-4 col-md-6 col-sm-6" key={index}>
                  <div className="d-flex align-items-center justify-content-between p-2 bg-light rounded">
                    <div className="d-flex align-items-center gap-2">
                      <div className="square--40 circle bg-primary text-white d-flex align-items-center justify-content-center">
                        <Icon className="fs-6"/>
                      </div>
                      <span className="fw-medium">{item.name}</span>
                    </div>
                    <h6 className="text-primary m-0">{item.price}</h6>
                  </div>
                </div>
              )
            })}
          </div>
          <div className="mt-3 text-muted small text-center">
            <p className="mb-0">* Prices inclusive of taxes. Happy Hour applies to select items</p>
          </div>
        </div>
      </div>
    </div>
  )
}