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
  image: string | null;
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
  debugger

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
                <div className="map-tooltip">
                  <div className="map-tooltip-img">
                    <Image
                      src={marker.image && marker.image.trim() !== "" ? marker.image : "/img/black-bacardi.jpeg"}
                      alt={marker.title}
                      width={80}
                      height={80}
                    />
                  </div>

                  <div className="map-tooltip-content">
                    <h4 className="map-tooltip-title">
                      {marker.title}
                    </h4>

                    <p className="map-tooltip-address">
                      <BsGeoAlt size={14} /> {marker.address || "No address"}
                    </p>

                    <p className="map-tooltip-phone">
                      <BsTelephone size={14} /> {marker.phone || "N/A"}
                    </p>

                    <p className="map-tooltip-rating">
                      ⭐⭐⭐⭐⭐ ({marker.reviewsCount})
                    </p>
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
