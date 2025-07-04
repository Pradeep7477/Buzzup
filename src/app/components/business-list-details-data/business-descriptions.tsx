import React from 'react'
import Link from 'next/link'

export default function BusinessDescriptions() {
    return (
        <div className="listingSingleblock mb-4" id="descriptions">
            <div className="SingleblockHeader">
                <Link data-bs-toggle="collapse" data-parent="#description" data-bs-target="#description" aria-controls="description" href="#" aria-expanded="false" className="collapsed"><h4 className="listingcollapseTitle">Description</h4></Link>
            </div>

            <div id="description" className="panel-collapse collapse show">
                <div className="card-body p-4 pt-2">
                    <p>At Urban Liquors, we invite you to explore our curated selection of premium red wines in an atmosphere of sophistication and comfort. Whether you're unwinding after a long day or hosting a gathering, our space offers:
                        Stunning Views – Sip your favorite vintage while enjoying panoramic vistas of the city skyline or serene landscapes through our expansive windows.
                        Luxurious Ambiance – Relax in our thoughtfully designed lounge, where modern elegance meets cozy warmth.
                        Expert Guidance – Our knowledgeable staff is here to help you discover new favorites, whether you prefer a bold Cabernet or a silky Pinot Noir.
                        Indulge in the art of wine at Urban Liquors—where every bottle tells a story, and every sip is a celebration.</p>
                    <p>Enjoy panoramic views of lush landscapes, rolling hills, and distant mountains from the expansive windows and private balconies. Watch the sunrise or sunset paint the sky in a myriad of colors, creating a daily masterpiece just for you. Retreat to the sumptuous bedrooms, each thoughtfully designed for ultimate comfort. Crisp linens, plush pillows, and tasteful decor create a haven of relaxation, ensuring restful nights and rejuvenating mornings.</p>
                </div>
            </div>
        </div>
    )
}
