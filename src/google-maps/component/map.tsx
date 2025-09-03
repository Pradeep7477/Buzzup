'use client';

import { GoogleMap, Marker, OverlayView } from "@react-google-maps/api";
import { useCallback, useEffect, useRef, useState } from "react";
import { BsGeoAlt, BsPatchCheckFill, BsStarFill, BsTelephone } from "react-icons/bs";
import { FaUtensils } from "react-icons/fa6";
import Link from "next/link";
import Image from "next/image";

// ✅ Import location context
import { useLocation } from "@/app/getLocation";

// === Props Types ===
interface MarkerType {
  id: string;
  position: {
    lat: number;
    lng: number;
  };
  title: string;
  address: string;
  phone: string;
  image: string;
  category: string;
  reviewsCount: number;
}

interface MapComponentProps {
  markers: MarkerType[];
  overlayWidth?: string;
  overlayHeight?: string;
  defaultLat?: number;
  defaultLng?: number;
  mapWidth?: string;
  mapHeight?: string;
  onLocationSelect?: (event: any) => void;
}



const defaultMapZoom = 15;

const defaultMapOptions = {
  zoomControl: true,
  tilt: 0,
  gestureHandling: 'auto',
  mapTypeId: 'roadmap',
};

const MapComponent = ({
  markers = [],
  mapWidth = '100%',
  mapHeight = '50vh',
  overlayWidth = "230px",
  overlayHeight = "120px",
  defaultLat = parseFloat(process.env.NEXT_PUBLIC_DEFAULT_LATITUDE!) || 28.558679,
  defaultLng = parseFloat(process.env.NEXT_PUBLIC_DEFAULT_LONGITUDE!) || 77.206877,
  onLocationSelect,
}: MapComponentProps) => {
  const mapRef = useRef<google.maps.Map | null>(null);
  const hasFitBoundsRef = useRef(false);
  const [hoveredMarkerId, setHoveredMarkerId] = useState<string | null>(null);
  const defaultMapContainerStyle = {
    width: mapWidth,
    height: mapHeight,
  };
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
      mapRef.current.setCenter({ lat: defaultLat, lng: defaultLng });
      mapRef.current.setZoom(defaultMapZoom);
    }
  }, [lat, lng, markers]);

  const [selectedPosition, setSelectedPosition] = useState<any>(null);
  const [address, setAddress] = useState("");

  const handleMapClick = useCallback((event: any) => {
    const lat = event.latLng.lat();
    const lng = event.latLng.lng();
    setSelectedPosition({ lat, lng });
    const geocoder = new window.google.maps.Geocoder();
    const latlng = {
      lat,
      lng,
    };

    geocoder.geocode({ location: latlng }, (results: any, status) => {
      if (status === "OK" && results[0]) {
        onLocationSelect?.(results)
        setAddress(results[0].formatted_address);
      } else {
        console.error("Geocoder failed: ", status);
        setAddress("Address not found");
      }
    });
  }, []);

  return (
    <div className="w-full">
      <GoogleMap
        mapContainerStyle={defaultMapContainerStyle}
        zoom={defaultMapZoom}
        options={defaultMapOptions}
        onLoad={(map: google.maps.Map) => { mapRef.current = map }}
        onClick={handleMapClick}
      >
        {selectedPosition && <Marker position={selectedPosition} />}
        {markers.map((marker) => (
          <Marker
            key={marker.id}
            position={marker.position}
            onMouseOver={() => setHoveredMarkerId(marker.id)}
            onMouseOut={() => setHoveredMarkerId(null)}
          >
            {hoveredMarkerId === marker.id && (
              <OverlayView
                position={marker.position}
                mapPaneName={OverlayView.OVERLAY_MOUSE_TARGET}
              >
                <div className="col-md-6 col-lg-4">
                  <div className="listingitem-container">
                    <div className="singlelisting-item bg-light border-0" style={{ width: overlayWidth }}>
                      <div className="listing-top-item" style={{ height: overlayHeight }}>
                        <Link href="#" className="topLink">
                          <Image
                            src={marker.image}
                            width={0}
                            height={0}
                            sizes="100vw"
                            style={{ width: '100%', height: '100%' }}
                            className="img-fluid"
                            alt={marker.title}
                          />
                        </Link>
                        <div className="opssListing position-absolute start-0 bottom-0 ms-3 mb-4 z-2">
                          <div className="d-flex align-items-center justify-content-between gap-2">
                            <div className="listing-details">
                              <h4 className="listingTitle">
                                <Link href="#" className="titleLink">
                                  {marker.title}
                                  <span className="verified">
                                    <BsPatchCheckFill className="m-0" />
                                  </span>
                                </Link>
                              </h4>
                              <div className="list-infos">
                                <div className="gap-3 mt-1">
                                  <div className="list-distance text-light d-flex align-items-center">
                                    <BsGeoAlt className="mb-0 me-2" />
                                    {marker.address}
                                  </div>
                                  <div className="list-calls text-light hide-mob mt-1 d-flex align-items-center">
                                    <BsTelephone className="mb-0 me-2" /> {marker.phone}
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
                                <span className="catTitle">{marker.category}</span>
                              </Link>
                            </div>
                          </div>
                          <div className="listing-rates">
                            <span className="d-flex align-items-center justify-content-start gap-1 text-sm">
                              {[...Array(5)].map((_, i) => (
                                <BsStarFill key={i} className="text-warning" />
                              ))}
                            </span>
                            <span className="text-md text-muted-2 hide-mob mt-2">
                              ({marker.reviewsCount} Reviews)
                            </span>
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
