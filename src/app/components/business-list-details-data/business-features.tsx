import React from 'react'
import Link from 'next/link'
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
    FaCreditCard
} from "react-icons/fa";
// import { FaDroplet, FaDumpsterFire, FaFan, FaHouseFire, FaMaskVentilator, FaOilCan, FaPlug, FaSmoking, FaToiletPaper, FaWheelchair, FaWifi } from 'react-icons/fa6'

const data = [
  {
    icon: FaWineBottle,
    title: 'Premium Wines'
  },
  {
    icon: FaBeer,
    title: 'Craft Beers'
  },
  {
    icon: FaGlassWhiskey,
    title: 'Imported Whiskey'
  },
  {
    icon: FaShoppingCart,
    title: 'Easy Checkout'
  },
  {
    icon: FaTags,
    title: 'Best Offers'
  },
  {
    icon: FaTruck,
    title: 'Home Delivery'
  },
  {
    icon: FaStore,
    title: 'In-store Pickup'
  },
  {
    icon: FaWifi,
    title: 'Free WiFi'
  },
  {
    icon: FaMusic,
    title: 'Live Music'
  },
  {
    icon: FaCouch,
    title: 'Lounge Area'
  },
  {
    icon: FaCreditCard,
    title: 'Card Payments'
  },
];

export default function Features() {
    return (
        <div className="listingSingleblock mb-4" id="features">
            <div className="SingleblockHeader">
                <Link data-bs-toggle="collapse" data-parent="#feature" data-bs-target="#feature" aria-controls="feature" href="#" aria-expanded="false" className="collapsed"><h4 className="listingcollapseTitle">Features</h4></Link>
            </div>

            <div id="feature" className="panel-collapse collapse show">
                <div className="card-body p-4 pt-2">
                    <div className="interioramenities-block">
                        <div className="interioramenities-body">
                            <div className="row align-items-start justify-content-start g-3">
                                {data.map((item, index) => {
                                    let Icon = item.icon
                                    return (
                                        <div className="col-xl-4 col-lg-4 col-md-4 col-sm-6" key={index}>
                                            <div className="d-flex align-items-center"><Icon className="text-primary me-2" />{item.title}</div>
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
