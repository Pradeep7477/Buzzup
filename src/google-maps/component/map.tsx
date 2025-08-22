'use client'

import { GoogleMap, Marker, OverlayView } from "@react-google-maps/api";
import { useEffect, useRef, useState } from "react";
import { BsGeoAlt, BsPatchCheckFill, BsStarFill, BsTelephone } from "react-icons/bs";
import { FaUtensils } from "react-icons/fa6";
import Link from "next/link";
import Image from "next/image";

// ✅ Import location context
import { useLocation } from "@/app/getLocation"; // change to correct path

const defaultMapContainerStyle = {
  width: '100%',
  height: '50vh',
};

const defaultMapZoom = 15;

const defaultLat = parseFloat(process.env.NEXT_PUBLIC_DEFAULT_LATITUDE!) || 28.558679;
const defaultLng = parseFloat(process.env.NEXT_PUBLIC_DEFAULT_LONGITUDE!) || 77.206877;

const defaultMapOptions = {
  zoomControl: true,
  tilt: 0,
  gestureHandling: 'auto',
  mapTypeId: 'roadmap',
};

// Dummy markers array — empty for now, can be dynamic
const markers: any[] = []; // You can populate this dynamically

const MapComponent = () => {
  const mapRef = useRef<google.maps.Map | null>(null);
  const hasFitBoundsRef = useRef(false);
  const [hoveredMarkerId, setHoveredMarkerId] = useState<number | null>(null);

  // ✅ Get user location from context
  const { lat, lng } = useLocation();

  useEffect(() => {
    if (!mapRef.current || hasFitBoundsRef.current) return;

    if (markers.length > 0) {
      const bounds = new window.google.maps.LatLngBounds();
      markers.forEach((marker) => bounds.extend(marker.position));
      mapRef.current.fitBounds(bounds);
      hasFitBoundsRef.current = true;
    } else if (lat && lng) {
      mapRef.current.setCenter({ lat, lng });
      mapRef.current.setZoom(defaultMapZoom);
    } else {
      mapRef.current.setCenter({lat: defaultLat, lng: defaultLng});
      mapRef.current.setZoom(defaultMapZoom);
    }
  }, [lat, lng]);

  return (
    <div className="w-full">
    <div className="container">
              <div className="row justify-content-start align-items-start">
                <div className="col-xl-8 col-lg-10 col-md-12 col-sm-12">
                  <div className="position-relative text-start py-4 mt-lg-0 mt-5">
                    <h2 className="text-white">Get Your Dream Places</h2>
                    <div className="heroSearch rounded-search style-01 mt-4">
                      <div className="row gx-lg-2 gx-md-2 gx-3 gy-sm-2 gy-2">
                        <div className="col-xl-10 col-lg-9 col-md-12">
                          <div className="row gx-lg-2 gx-md-2 gx-3 gy-sm-2 gy-2">
                            <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12">
                              <div className="form-group">
                                <div className="mobSearch d-flex align-items-center justify-content-start">
                                  <div className="flexStart ps-2">
                                    <span className="fw-semibold text-dark">Find</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12 single-border">
                              <div className="form-group">
                                <div className="mobSearch d-flex align-items-center justify-content-start">
                                  <div className="flexStart ps-2">
                                    <span className="fw-semibold text-dark">Where</span>
                                  </div>
                                  <input
                                    type="text"
                                    className="form-control fs-6 fw-medium border-0"
                                    placeholder="Location"
                                    onChange={(e) => console.log(e.target.value)}
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="col-xl-2 col-lg-3 col-md-12 col-sm-12">
                          <div className="form-group">
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
      <GoogleMap
        mapContainerStyle={defaultMapContainerStyle} // temp center; will be updated onLoad
        zoom={defaultMapZoom}
        options={defaultMapOptions}
        onLoad={(map: google.maps.Map) => { mapRef.current = map }}
      >
        {markers.map((marker: any, index: any) => (
          <Marker
            key={index}
            position={marker.position}
            onMouseOver={() => setHoveredMarkerId(marker.id)}
            onMouseOut={() => setHoveredMarkerId(null)}
          >
            {hoveredMarkerId === marker.id && (
              <OverlayView
                position={marker.position}
                mapPaneName={OverlayView.OVERLAY_MOUSE_TARGET}
              >
                {/* Your popup content here */}
                <div className="col-md-6 col-lg-4">
                  <div className="listingitem-container">
                    <div className="singlelisting-item bg-light border-0" style={{ width: "230px" }}>
                      <div className="listing-top-item" style={{ height: "120px" }}>
                        <Link href="#" className="topLink">
                          <Image
                            src="/img/events-gallery-3.jpg"
                            width={0}
                            height={0}
                            sizes="100vw"
                            style={{ width: '100%', height: '100%' }}
                            className="img-fluid"
                            alt="Listing Image"
                          />
                        </Link>
                        <div className="opssListing position-absolute start-0 bottom-0 ms-3 mb-4 z-2">
                          <div className="d-flex align-items-center justify-content-between gap-2">
                            <div className="listing-details">
                              <h4 className="listingTitle">
                                <Link href="#" className="titleLink">
                                  The Big Bumble Gym
                                  <span className="verified">
                                    <BsPatchCheckFill className="m-0" />
                                  </span>
                                </Link>
                              </h4>
                              <div className="list-infos">
                                <div className="gap-3 mt-1">
                                  <div className="list-distance text-light d-flex align-items-center">
                                    <BsGeoAlt className="mb-0 me-2" />
                                    Jakarta, USA
                                  </div>
                                  <div className="list-calls text-light hide-mob mt-1 d-flex align-items-center">
                                    <BsTelephone className="mb-0 me-2" /> +1 234 567 890
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="listing-footer-item border-0">
                        <div className="d-flex align-items-center justify-content-between gap-2">
                          <div className="catdWraps">
                            <div className="flex-start">
                              <Link href="#" className="d-flex align-items-center justify-content-start gap-2">
                                <span className="text-primary">
                                  <FaUtensils />
                                </span>
                                <span className="catTitle">Restaurant</span>
                              </Link>
                            </div>
                          </div>
                          <div className="listing-rates">
                            <span className="d-flex align-items-center justify-content-start gap-1 text-sm">
                              {[...Array(5)].map((_, i) => (
                                <BsStarFill key={i} className="text-warning" />
                              ))}
                            </span>
                            <span className="text-md text-muted-2 hide-mob mt-2">(42 Reviews)</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </OverlayView>
            )}
          </Marker>
        ))}
      </GoogleMap>
    </div>
  );
};

export { MapComponent };
