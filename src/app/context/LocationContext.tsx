'use client';

import React, { ReactNode, createContext, useContext, useEffect, useState, useCallback } from 'react';
import SweetAlertService from '../services/SweetAlertService';

interface Location {
  city: string;
  state: string;
  country: string;
  lat: number;
  lng: number;
  formatted_address?: string;
  place_id?: string;
}

interface LocationSuggestion {
  description: string;
  place_id: string;
  structured_formatting: {
    main_text: string;
    secondary_text: string;
  };
}

interface LocationContextType {
  currentLocation: Location | null;
  setCurrentLocation: (location: Location) => void;
  updateLocationOnPageChange: () => void;
  isLoadingLocation: boolean;
  getPlaceSuggestions: (input: string) => Promise<LocationSuggestion[]>;
  getPlaceDetails: (placeId: string) => Promise<Location | null>;
  refreshCurrentLocation: () => Promise<void>;
  isRefreshingLocation: boolean;
}

const defaultLat = parseFloat(process.env.NEXT_PUBLIC_DEFAULT_LATITUDE!) || 28.558679;
const defaultLng = parseFloat(process.env.NEXT_PUBLIC_DEFAULT_LONGITUDE!) || 77.206877;

// Default location
const DEFAULT_LOCATION: Location = {
  city: 'Mumbai',
  state: 'Maharashtra',
  country: 'India',
  lat: 19.0760,
  lng: 72.8777,
  formatted_address: 'Mumbai, Maharashtra, India'
};

// Create the context with default values
const LocationContext = createContext<LocationContextType>({
  currentLocation: null,
  setCurrentLocation: () => { },
  updateLocationOnPageChange: () => { },
  isLoadingLocation: true,
  getPlaceSuggestions: async () => [],
  getPlaceDetails: async () => null,
  refreshCurrentLocation: async () => { },
  isRefreshingLocation: false,
});

export function useLocation() {
  const context = useContext(LocationContext);
  if (!context) {
    throw new Error('useLocation must be used within a LocationProvider');
  }
  return context;
}

interface LocationProviderProps {
  children: ReactNode;
}

export function LocationProvider({ children }: LocationProviderProps) {
  const [currentLocation, setCurrentLocation] = useState<Location | null>(null);
  const [isLoadingLocation, setIsLoadingLocation] = useState(true);
  const [isRefreshingLocation, setIsRefreshingLocation] = useState(false);
  const [autocompleteService, setAutocompleteService] = useState<google.maps.places.AutocompleteService | null>(null);
  const [placesService, setPlacesService] = useState<google.maps.places.PlacesService | null>(null);
  const [geocoder, setGeocoder] = useState<google.maps.Geocoder | null>(null);
  const [googleMapsLoaded, setGoogleMapsLoaded] = useState(false);

  // Check if Google Maps Places library is available
  const isPlacesLibraryAvailable = useCallback(() => {
    return window.google &&
      window.google.maps &&
      window.google.maps.places &&
      window.google.maps.places.AutocompleteService &&
      window.google.maps.places.PlacesService;
  }, []);

  // Initialize Google Maps services
  useEffect(() => {
    const initGoogleServices = () => {
      if (isPlacesLibraryAvailable()) {
        try {
          // Initialize Autocomplete Service
          const autoService = new window.google.maps.places.AutocompleteService();
          setAutocompleteService(autoService);

          // Initialize Places Service (we'll create a dummy div for it)
          const dummyDiv = document.createElement('div');
          const placesService = new window.google.maps.places.PlacesService(dummyDiv);
          setPlacesService(placesService);

          // Initialize Geocoder
          const geoService = new window.google.maps.Geocoder();
          setGeocoder(geoService);

          setGoogleMapsLoaded(true);
          // console.log('Google Maps services initialized successfully');
        } catch (err) {
          console.error('Error initializing Google Maps services:', err);
          setGoogleMapsLoaded(false);
        }
      } else {
        console.warn('Google Maps Places library not loaded yet');
        setGoogleMapsLoaded(false);
      }
    };

    // Check if Google Maps is already loaded with Places library
    if (isPlacesLibraryAvailable()) {
      initGoogleServices();
    } else {
      // Wait for Google Maps to load with Places library
      let checkAttempts = 0;
      const maxAttempts = 50; // 5 seconds total (50 * 100ms)

      const checkGoogle = setInterval(() => {
        checkAttempts++;

        if (isPlacesLibraryAvailable()) {
          initGoogleServices();
          clearInterval(checkGoogle);
        } else if (checkAttempts >= maxAttempts) {
          console.warn('Google Maps Places library failed to load after maximum attempts');
          setGoogleMapsLoaded(false);
          clearInterval(checkGoogle);
        }
      }, 100);

      // Cleanup interval
      return () => {
        clearInterval(checkGoogle);
      };
    }
  }, [isPlacesLibraryAvailable]);

  // Extract city and state from address components
  const extractLocationInfo = useCallback((components: google.maps.GeocoderAddressComponent[]) => {
    let cityName = '';
    let stateName = '';

    for (const component of components) {
      const types = component.types;
      if (types.includes('locality')) {
        cityName = component.long_name;
      } else if (types.includes('administrative_area_level_1')) {
        stateName = component.long_name;
      } else if (types.includes('administrative_area_level_2') && !cityName) {
        cityName = component.long_name;
      } else if (types.includes('sublocality') && !cityName) {
        cityName = component.long_name;
      } else if (types.includes('neighborhood') && !cityName) {
        cityName = component.long_name;
      }
    }

    return { cityName, stateName };
  }, []);

  const fetchLocationFromCoords = useCallback(async (lat: number, lng: number): Promise<Location> => {
    return new Promise((resolve) => {
      if (geocoder) {
        geocoder.geocode({ location: { lat, lng } }, (results, status) => {
          if (status === 'OK' && results && results.length > 0) {
            const address = results[0];
            const components = address.address_components || [];

            const { cityName, stateName } = extractLocationInfo(components);

            const location: Location = {
              city: cityName || 'Current Location',
              state: stateName,
              country: 'India',
              lat: lat,
              lng: lng,
              formatted_address: address.formatted_address,
              place_id: `current_${Date.now()}`
            };

            resolve(location);
          } else {
            // Fallback if reverse geocoding fails
            const fallbackLocation: Location = {
              city: 'Current Location',
              state: '',
              country: 'India',
              lat: lat,
              lng: lng,
              formatted_address: 'Current Location',
              place_id: `current_${Date.now()}`
            };
            resolve(fallbackLocation);
          }
        });
      } else {
        // Fallback without Google Maps Geocoder
        const fallbackLocation: Location = {
          city: 'Current Location',
          state: '',
          country: 'India',
          lat: lat,
          lng: lng,
          formatted_address: 'Current Location',
          place_id: `current_${Date.now()}`
        };
        resolve(fallbackLocation);
      }
    });
  }, [geocoder, extractLocationInfo]);

  const refreshCurrentLocation = useCallback(async (): Promise<void> => {
    if (!navigator.geolocation) {
      SweetAlertService.info({
        message: 'Geolocation not supported by your browser.',
      });
      return;
    }

    setIsRefreshingLocation(true);

    return new Promise((resolve) => {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const { latitude, longitude } = position.coords;
            const location = await fetchLocationFromCoords(latitude, longitude);

            setCurrentLocation(location);
            localStorage.setItem('currentLocation', JSON.stringify(location));
            localStorage.setItem('Currentlatitude', latitude.toString());
            localStorage.setItem('Currentlongitude', longitude.toString());

            SweetAlertService.success({
              message: `Location refreshed to ${location.city}${location.state ? `, ${location.state}` : ''}`,
            });
          } catch (error) {
            console.error('Error refreshing location:', error);
            SweetAlertService.error('Failed to refresh location.');
          } finally {
            setIsRefreshingLocation(false);
            resolve();
          }
        },
        (error) => {
          console.error('Geolocation error:', error);
          let errorMessage = 'Unable to access your location';

          switch (error.code) {
            case error.PERMISSION_DENIED:
              errorMessage = 'Location access denied. Please enable location permissions.';
              break;
            case error.POSITION_UNAVAILABLE:
              errorMessage = 'Location information unavailable.';
              break;
            case error.TIMEOUT:
              errorMessage = 'Location request timed out.';
              break;
          }
          SweetAlertService.error(errorMessage);
          setIsRefreshingLocation(false);
          resolve();
        },
        {
          enableHighAccuracy: true,
          timeout: 15000,
          maximumAge: 0
        }
      );
    });
  }, [fetchLocationFromCoords]);

  const initializeLocation = useCallback(async () => {
    try {
      // Try to get saved location from localStorage
      const savedLocation = localStorage.getItem('currentLocation');
      if (savedLocation) {
        const locationData = JSON.parse(savedLocation);
        setCurrentLocation(locationData);
        setIsLoadingLocation(false);
        return;
      }

      // Try to get current location
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          async (position) => {
            const location = await fetchLocationFromCoords(
              position.coords.latitude,
              position.coords.longitude
            );

            setCurrentLocation(location);
            localStorage.setItem('currentLocation', JSON.stringify(location));
            localStorage.setItem('Currentlatitude', position.coords.latitude.toString());
            localStorage.setItem('Currentlongitude', position.coords.longitude.toString());
            setIsLoadingLocation(false);
          },
          async (error) => {
            console.warn('Geolocation failed, using default location:', error);
            setCurrentLocation(DEFAULT_LOCATION);
            localStorage.setItem('currentLocation', JSON.stringify(DEFAULT_LOCATION));
            setIsLoadingLocation(false);

            SweetAlertService.info({
              message: 'Location access denied. Using default location.',
            });
          },
          {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 300000 // 5 minutes cache
          }
        );
      } else {
        // Fallback to default location
        setCurrentLocation(DEFAULT_LOCATION);
        localStorage.setItem('currentLocation', JSON.stringify(DEFAULT_LOCATION));
        setIsLoadingLocation(false);

        SweetAlertService.info({
          message: 'Geolocation not supported. Using default location.',
        });
      }
    } catch (error) {
      console.error('Location initialization error:', error);
      setCurrentLocation(DEFAULT_LOCATION);
      setIsLoadingLocation(false);
    }
  }, [fetchLocationFromCoords]);

  useEffect(() => {
    initializeLocation();
  }, [initializeLocation]);

  const updateLocationOnPageChange = useCallback(() => {
    // This function can be called on route changes to refresh location
    const savedLocation = localStorage.getItem('currentLocation');
    if (savedLocation) {
      try {
        const location = JSON.parse(savedLocation);
        setCurrentLocation(location);

        // Also update the global lat/lng for backward compatibility
        localStorage.setItem('Currentlatitude', location.lat.toString());
        localStorage.setItem('Currentlongitude', location.lng.toString());
      } catch (error) {
        console.error('Error parsing saved location:', error);
      }
    }
  }, []);

  const handleSetCurrentLocation = useCallback((location: Location) => {
    setCurrentLocation(location);
    localStorage.setItem('currentLocation', JSON.stringify(location));

    // Also update the global lat/lng in localStorage for backward compatibility
    localStorage.setItem('Currentlatitude', location.lat.toString());
    localStorage.setItem('Currentlongitude', location.lng.toString());

    // Show success message
    SweetAlertService.success({
      message: `Location updated to ${location.city}${location.state ? `, ${location.state}` : ''}`,
    });

    // Dispatch custom event for other components to listen to location changes
    window.dispatchEvent(new CustomEvent('locationChanged', { detail: location }));
  }, []);

  const getPlaceSuggestions = useCallback(async (input: string): Promise<LocationSuggestion[]> => {
    if (!autocompleteService || !input.trim() || !googleMapsLoaded) {
      return [];
    }

    return new Promise((resolve) => {
      autocompleteService.getPlacePredictions(
        {
          input: input,
          types: ['(cities)'],
          componentRestrictions: { country: 'in' } // Restrict to India
        },
        (predictions, status) => {
          if (status === google.maps.places.PlacesServiceStatus.OK && predictions) {
            resolve(predictions.map(prediction => ({
              description: prediction.description,
              place_id: prediction.place_id,
              structured_formatting: prediction.structured_formatting!
            })));
          } else {
            // Fallback: try without type restrictions
            autocompleteService.getPlacePredictions(
              {
                input: input,
                componentRestrictions: { country: 'in' }
              },
              (fallbackPredictions, fallbackStatus) => {
                if (fallbackStatus === google.maps.places.PlacesServiceStatus.OK && fallbackPredictions) {
                  resolve(fallbackPredictions.map(prediction => ({
                    description: prediction.description,
                    place_id: prediction.place_id,
                    structured_formatting: prediction.structured_formatting!
                  })));
                } else {
                  console.warn('Autocomplete request failed:', fallbackStatus);
                  resolve([]);
                }
              }
            );
          }
        }
      );
    });
  }, [autocompleteService, googleMapsLoaded]);

  // Get detailed place information from Google Places API
  const getPlaceDetails = useCallback(async (placeId: string): Promise<Location | null> => {
    if (!placesService || !googleMapsLoaded) {
      console.error('Places service not available');
      return null;
    }

    return new Promise((resolve) => {
      placesService.getDetails(
        {
          placeId: placeId,
          fields: ['geometry', 'name', 'formatted_address', 'address_components']
        },
        (place, status) => {
          if (status === google.maps.places.PlacesServiceStatus.OK && place) {
            const lat = place.geometry?.location?.lat() || defaultLat;
            const lng = place.geometry?.location?.lng() || defaultLng;

            const location: Location = {
              city: place.name || 'Unknown',
              state: '',
              country: 'India',
              lat: lat,
              lng: lng,
              formatted_address: place.formatted_address,
              place_id: placeId
            };

            // Extract city and state from address components
            if (place.address_components) {
              const { cityName, stateName } = extractLocationInfo(place.address_components);
              if (cityName) location.city = cityName;
              if (stateName) location.state = stateName;
            }

            resolve(location);
          } else {
            console.error('Place details request failed:', status);
            resolve(null);
          }
        }
      );
    });
  }, [placesService, extractLocationInfo, googleMapsLoaded]);

  const value = {
    currentLocation,
    setCurrentLocation: handleSetCurrentLocation,
    updateLocationOnPageChange,
    isLoadingLocation,
    getPlaceSuggestions,
    getPlaceDetails,
    refreshCurrentLocation,
    isRefreshingLocation
  };

  return (
    <LocationContext.Provider value={value}>
      {children}
    </LocationContext.Provider>
  );
}