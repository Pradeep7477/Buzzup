'use client';

import React, { ReactNode, createContext, useContext, useEffect, useState } from 'react';
import SweetAlertService from './services/SweetAlertService';

// Types for our context value
interface Location {
  city: string;
  state: string;
  country: string;
  lat: number;
  lng: number;
}

interface LocationContextType {
  lat: number | null;
  lng: number | null;
  city: string | null;
  loading: boolean;
  error: string | null;
  updateLocation: (location: Location) => void;
}

const defaultLat = parseFloat(process.env.NEXT_PUBLIC_DEFAULT_LATITUDE!);
const defaultLng = parseFloat(process.env.NEXT_PUBLIC_DEFAULT_LONGITUDE!);

// Create the context with default values
const LocationContext = createContext<LocationContextType>({
  lat: null,
  lng: null,
  city: null,
  loading: true,
  error: null,
  updateLocation: () => { },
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

  // Load location from localStorage on initial render
  useEffect(() => {
    const savedLocation = localStorage.getItem('userLocation');
    if (savedLocation) {
      try {
        const locationData = JSON.parse(savedLocation);
        setLat(locationData.lat);
        setLng(locationData.lng);
        setCity(locationData.city);
        setLoading(false);
        return;
      } catch (error) {
        console.error('Error parsing saved location:', error);
      }
    }

    // If no saved location, get from geolocation
    getCurrentLocation();
  }, []);

  const getCurrentLocation = () => {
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
          updateLocationFromCoords(latitude, longitude, geocoder);
        },
        (geoError) => {
          // On geolocation error fallback to default location
          updateLocationFromCoords(defaultLat, defaultLng, geocoder);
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
      updateLocationFromCoords(defaultLat, defaultLng, geocoder);
      setLoading(false);
    }
  };

  const updateLocationFromCoords = (latitude: number, longitude: number, geocoder: google.maps.Geocoder) => {
    setLat(latitude);
    setLng(longitude);

    geocoder.geocode({ location: { lat: latitude, lng: longitude } }, (results, status) => {
      if (status === 'OK' && results && results.length > 0) {
        const components = results[0].address_components;
        const cityComponent = components.find(component => component.types.includes('locality'));
        if (cityComponent) {
          const newCity = cityComponent.long_name;
          setCity(newCity);

          // Save to localStorage
          const locationData = {
            lat: latitude,
            lng: longitude,
            city: newCity
          };
          localStorage.setItem('userLocation', JSON.stringify(locationData));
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
  };

  const updateLocation = (location: Location) => {
    setLat(location.lat);
    setLng(location.lng);
    setCity(location.city);

    // Save to localStorage
    const locationData = {
      lat: location.lat,
      lng: location.lng,
      city: location.city
    };
    localStorage.setItem('userLocation', JSON.stringify(locationData));

    // Show success message
    SweetAlertService.success({
      message: `Location updated to ${location.city}`,
    });

    // Refresh the page to update listings
    setTimeout(() => {
      window.location.reload();
    }, 1000);
  };

  return (
    <LocationContext.Provider value={{ lat, lng, city, loading, error, updateLocation }}>
      {children}
    </LocationContext.Provider>
  );
}