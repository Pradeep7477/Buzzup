import React from 'react'
import Link from 'next/link'

export default function Maps() {
    return (
        <div className="listingSingleblock mb-4" id="maps">
            <div className="SingleblockHeader">
                <Link data-bs-toggle="collapse" data-parent="#map" data-bs-target="#map" aria-controls="map" href="#" aria-expanded="false" className="collapsed"><h4 className="listingcollapseTitle">Map</h4></Link>
            </div>

            <div id="map" className="panel-collapse collapse show">
                <div className="card-body p-4 pt-2">
                    <div className="map-container rounded-3 overflow-hidden">
                        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15090.183774083564!2d72.82822336977539!3d18.99565!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7cef0d17ace6f%3A0xba0d758b25d8b289!2sICICI%20Bank%20Curry%20Road%2C%20Mumbai-Branch%20%26%20ATM!5e0!3m2!1sen!2sin!4v1624183548415!5m2!1sen!2sin" className="full-width" height="450" style={{ border: '0' }} allowFullScreen loading="lazy"></iframe>
                    </div>
                </div>
            </div>
        </div>
    )
}
















// 'use client';
// import React from 'react';
// import GoogleMapReact from 'google-map-react';
// import Link from 'next/link';

// Marker component definition
// const MapMarker = ({
//     lat,
//     lng,
//     title,
// }: {
//     lat: number;
//     lng: number;
//     title: string;
// }) => (
    // <div style={{ color: 'red', fontWeight: 'bold' }}>
    //     📍 {title}
    // </div>
// );


// ✅ Marker Data
// const markerData = [
//     {
//         id: 1,
//         lat: 18.99565,
//         lng: 72.82822,
//         title: "ICICI Bank Curry Road, Mumbai"
//     },
//     {
//         id: 2,
//         lat: 19.0760,
//         lng: 72.8777,
//         title: "Gateway of India"
//     },
//     {
//         id: 3,
//         lat: 19.2183,
//         lng: 72.9781,
//         title: "Powai Lake"
//     }
// ];


// export default function Maps() {
//     const defaultCenter = {
//         lat: 18.99565,
//         lng: 72.82822,
//     };

//     const defaultZoom = 15;

//     return (
//         <div className="listingSingleblock mb-4" id="maps">
//             <div className="SingleblockHeader">
//                 <Link data-bs-toggle="collapse" data-parent="#map" data-bs-target="#map" aria-controls="map" href="#" aria-expanded="false" className="collapsed">
//                     <h4 className="listingcollapseTitle">Map</h4>
//                 </Link>
//             </div>

//             <div id="map" className="panel-collapse collapse show">
//                 <div className="card-body p-4 pt-2">
//                     <div className="map-container rounded-3 overflow-hidden" style={{ height: '450px', width: '100%' }}>
//                         <GoogleMapReact
//                             bootstrapURLKeys={{ key: 'AIzaSyAz8B3_kuurc9ui7pzL1IKf83T9fCY5Wbw' }}
//                             defaultCenter={defaultCenter}
//                             defaultZoom={defaultZoom}
//                         >
//                             {markerData.map((marker) => (
//                                 <MapMarker key={marker.id} lat={marker.lat} lng={marker.lng} title={marker.title} />
//                             ))}
//                         </GoogleMapReact>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// }
