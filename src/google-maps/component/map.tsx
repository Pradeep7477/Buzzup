'use client';

import { GoogleMap, Marker, OverlayView } from "@react-google-maps/api";
import { useCallback, useEffect, useRef, useState } from "react";
import { BsGeoAlt, BsTelephone } from "react-icons/bs";
import Image from "next/image";
import { useLocation } from "@/app/getLocation";

interface MarkerType {
  id: string;
  position: { lat: number; lng: number };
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
  show?: boolean;
  onLocationSelect?: (event: any) => void;
}

const defaultMapZoom = 15;
const defaultMapOptions = {
  zoomControl: true,
  tilt: 0,
  gestureHandling: "auto",
  mapTypeId: "roadmap",
};

const MapComponent = ({
  markers = [],
  mapWidth = "100%",
  mapHeight = "50vh",
  overlayWidth = "230px",
  overlayHeight = "120px",
  onLocationSelect,
  show = true,
  defaultLat = 23.2599,
  defaultLng = 77.4126,
}: MapComponentProps) => {

  const mapRef = useRef<google.maps.Map | null>(null);
  const hasFitBoundsRef = useRef(false);

  const [hoveredMarkerId, setHoveredMarkerId] = useState<string | null>(null);
  const { lat, lng } = useLocation();

  const containerStyle = { width: mapWidth, height: mapHeight };

  /* ------------------------------------------------------------------
      FIX 1: Re-render and resize map whenever show = true
  ------------------------------------------------------------------ */
  useEffect(() => {
    if (!show) return;

    setTimeout(() => {
      if (mapRef.current) {
        google.maps.event.trigger(mapRef.current, "resize");

        // Reset fit bounds
        hasFitBoundsRef.current = false;

        if (markers.length > 0) {
          const bounds = new google.maps.LatLngBounds();
          markers.forEach((m) => bounds.extend(m.position));
          mapRef.current.fitBounds(bounds);
        } else if (lat && lng) {
          mapRef.current.setCenter({ lat, lng });
          mapRef.current.setZoom(defaultMapZoom);
        } else {
          mapRef.current.setCenter({ lat: defaultLat, lng: defaultLng });
          mapRef.current.setZoom(defaultMapZoom);
        }
      }
    }, 250);
  }, [show]);


  /* ------------------------------------------------------------------
      FIX 2: First time loading / initial centering
  ------------------------------------------------------------------ */
  useEffect(() => {
    if (!mapRef.current || hasFitBoundsRef.current) return;

    if (markers.length > 0) {
      const bounds = new google.maps.LatLngBounds();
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


  /* ------------------------------------------------------------------
      CLICK TO SELECT LOCATION
  ------------------------------------------------------------------ */
  const [selectedPosition, setSelectedPosition] = useState<any>(null);
  const [address, setAddress] = useState("");

  const handleMapClick = useCallback(
    (event: google.maps.MapMouseEvent) => {
      if (!event.latLng) return;

      const lat = event.latLng.lat();
      const lng = event.latLng.lng();

      setSelectedPosition({ lat, lng });

      const geocoder = new google.maps.Geocoder();
      geocoder.geocode({ location: { lat, lng } }, (results, status) => {
        if (status === "OK" && results?.[0]) {
          onLocationSelect?.(results);
          setAddress(results[0].formatted_address);
        } else {
          setAddress("Address not found");
          console.error("Geocoder failed:", status);
        }
      });
    },
    [onLocationSelect]
  );


  return (
    <div className="w-full">
      <GoogleMap
        mapContainerStyle={containerStyle}
        zoom={defaultMapZoom}
        options={defaultMapOptions}
        onLoad={(map) => { mapRef.current = map; }}   // <-- FIXED TYPE
        onClick={handleMapClick}
      >
        {/* Selected Marker */}
        {selectedPosition && <Marker position={selectedPosition} />}

        {/* Show All Other Markers */}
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
                      src={
                        marker.image?.trim()
                          ? marker.image
                          : "/img/black-bacardi.jpeg"
                      }
                      alt={marker.title}
                      width={80}
                      height={80}
                    />
                  </div>

                  <div className="map-tooltip-content">
                    <h4 className="map-tooltip-title">{marker.title}</h4>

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
