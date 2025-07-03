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
                    <p>Red Wine 101: Understanding Different Types of Red Wine

                        Red wine comes in different types, from dry to sweet.
                        The taste and body of red wine can vary based on factors like climate and fermentation.
                        Popular types of red wine include Cabernet Sauvignon, Merlot, Pinot Noir, and Syrah.
                        Sweet red wines like Lambrusco and Port offer a fruity and indulgent experience..</p>
                    <p>Enjoy panoramic views of lush landscapes, rolling hills, and distant mountains from the expansive windows and private balconies. Watch the sunrise or sunset paint the sky in a myriad of colors, creating a daily masterpiece just for you. Retreat to the sumptuous bedrooms, each thoughtfully designed for ultimate comfort. Crisp linens, plush pillows, and tasteful decor create a haven of relaxation, ensuring restful nights and rejuvenating mornings.</p>
                </div>
            </div>
        </div>
    )
}
