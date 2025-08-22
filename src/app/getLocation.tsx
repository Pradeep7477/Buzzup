'use client';

import React, { ReactNode, createContext, useContext, useEffect, useState } from 'react';
import SweetAlertService from './services/SweetAlertService';

// Types for our context value
interface LocationContextType {
  lat: number | null;
  lng: number | null;
  city: string | null;
  loading: boolean;
  error: string | null;
}

const defaultLat = parseFloat(process.env.NEXT_PUBLIC_DEFAULT_LATITUDE!) || 28.558679;
const defaultLng = parseFloat(process.env.NEXT_PUBLIC_DEFAULT_LONGITUDE!) || 77.206877;

// Create the context with default values
const LocationContext = createContext<LocationContextType>({
  lat: null,
  lng: null,
  city: null,
  loading: true,
  error: null,
});

// Hook to consume the context easily
export function useLocation() {
  return useContext(LocationContext);
}

interface LocationProviderProps {
  children: ReactNode;
}

export function LocationProvider({ children }: LocationProviderProps) {
  const [lat, setLat] = useState<number | null>(null);
  const [lng, setLng] = useState<number | null>(null);
  const [city, setCity] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Wait for Google Maps API to be loaded
    if (!window.google || !window.google.maps || !window.google.maps.Geocoder) {
      setError('Google Maps API is not loaded');
      setLoading(false);
      return;
    }

    const geocoder = new window.google.maps.Geocoder();

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const latitude = position.coords.latitude;
          const longitude = position.coords.longitude;
          setLat(latitude);
          setLng(longitude);
          localStorage.setItem('userLat', latitude.toString());
          localStorage.setItem('userLng', longitude.toString());

          geocoder.geocode({ location: { lat: latitude, lng: longitude } }, (results, status) => {
            if (status === 'OK' && results && results.length > 0) {
              const components = results[0].address_components;
              const cityComponent = components.find(component => component.types.includes('locality'));
              if (cityComponent) {
                setCity(cityComponent.long_name);
              } else {
                setCity(null);
                console.warn('City not found in address components');
              }
            } else {
              console.error('Geocoding failed or no results:', status, results);
              setError('Failed to get city from coordinates');
            }
            setLoading(false);
          });
        },
        (geoError) => {
          // On geolocation error fallback to default location
          setLat(defaultLat);
          setLng(defaultLng);
          geocoder.geocode({ location: { lat: defaultLat, lng: defaultLng } }, (results, status) => {
            if (status === 'OK' && results && results.length > 0) {
              const components = results[0].address_components;
              const cityComponent = components.find(component => component.types.includes('locality'));
              if (cityComponent) {
                setCity(cityComponent.long_name);
              } else {
                setCity(null);
                console.warn('City not found in address components');
              }
            } else {
              setError('Failed to get city from default coordinates');
              console.error('Geocoding failed or no results:', status, results);
            }
            setLoading(false);
          });
          SweetAlertService.info({
            message: 'Location access denied or unavailable.',
          });
        }
      );
    } else {
      setError('Geolocation is not supported by your browser.');
      SweetAlertService.info({
        message: 'Geolocation is not supported by your browser.',
      });
      setLat(defaultLat);
      setLng(defaultLng);
          geocoder.geocode({ location: { lat: defaultLat, lng: defaultLng } }, (results, status) => {
            if (status === 'OK' && results && results.length > 0) {
              const components = results[0].address_components;
              const cityComponent = components.find(component => component.types.includes('locality'));
              if (cityComponent) {
                setCity(cityComponent.long_name);
              } else {
                setCity(null);
                console.warn('City not found in address components');
              }
            } else {
              setError('Failed to get city from default coordinates');
              console.error('Geocoding failed or no results:', status, results);
            }
            setLoading(false);
          });
      setLoading(false);
    }
  }, []);

  return (
    <LocationContext.Provider value={{ lat, lng, city, loading, error }}>
      {children}
    </LocationContext.Provider>
  );
}
