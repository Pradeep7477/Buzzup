import React from 'react'
import Link from 'next/link'
import {
  FaWineBottle,
  FaBeer,
  FaGlassWhiskey,
  FaShoppingCart,
  FaTags,
  FaRegClock,
  FaWineGlassAlt,
  FaCocktail,
} from 'react-icons/fa'

interface MenuItem {
  itemName: string
  itemPrice: number | string
  categoryId?: string
  menuImage?: string
}

interface Props {
  menuItems: MenuItem[]
}

const categoryIcons: Record<string, any> = {
  appetizers: FaWineGlassAlt,
  'main-courses': FaWineBottle,
  desserts: FaCocktail,
  beer: FaBeer,
  whiskey: FaGlassWhiskey,
  special: FaTags,
  online: FaShoppingCart,
  happyhour: FaRegClock,
}

export default function BusinessPricingTwo({ menuItems }: Props) {
  return (
    <div className="listingSingleblock mb-4" id="pricingss">
      <div className="SingleblockHeader">
        <Link
          data-bs-toggle="collapse"
          data-parent="#pricing"
          data-bs-target="#pricing"
          aria-controls="pricing"
          href="#"
          aria-expanded="false"
          className="collapsed"
        >
          <h4 className="listingcollapseTitle">Menu & Pricing</h4>
        </Link>
      </div>

      <div id="pricing" className="panel-collapse collapse show">
        <div className="card-body p-3">
          <div className="row g-2">
            {menuItems?.map((item, index) => {
              const Icon = categoryIcons[item.categoryId ?? 'special'] || FaTags
              return (
                <div className="col-lg-4 col-md-6 col-sm-6" key={index}>
                  <div className="d-flex align-items-center justify-content-between p-2 bg-light rounded">
                    <div className="d-flex align-items-center gap-2">
                      <div className="square--40 circle bg-primary text-white d-flex align-items-center justify-content-center">
                        <Icon className="fs-6" />
                      </div>
                      <span className="fw-medium">{item.itemName}</span>
                    </div>
                    <h6 className="text-primary m-0">
                      ₹{item.itemPrice}
                    </h6>
                  </div>
                </div>
              )
            })}
          </div>
          <div className="mt-3 text-muted small text-center">
            <p className="mb-0">
              * Prices inclusive of taxes. Happy Hour applies to select items
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
