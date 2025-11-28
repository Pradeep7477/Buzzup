'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { BsSearch, BsCheck, BsGeoAlt, BsX, BsCrosshair2, BsClock, BsStarFill, BsTrash } from 'react-icons/bs';
import { useLocation } from '@/app/context/LocationContext';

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

interface LocationSelectorProps {
  isOpen: boolean;
  onClose: () => void;
  currentCity: string | null;
  onLocationSelect: (location: Location) => void;
}

// Popular Cities Data (fallback)
const POPULAR_CITIES: Location[] = [
  { city: 'Ahmedabad', state: 'Gujarat', country: 'India', lat: 23.0225, lng: 72.5714 },
  { city: 'Bengaluru', state: 'Karnataka', country: 'India', lat: 12.9716, lng: 77.5946 },
  { city: 'Chandigarh', state: 'Chandigarh', country: 'India', lat: 30.7333, lng: 76.7794 },
  { city: 'Chennai', state: 'Tamil Nadu', country: 'India', lat: 13.0827, lng: 80.2707 },
  { city: 'Delhi', state: 'Delhi', country: 'India', lat: 28.6139, lng: 77.2090 },
  { city: 'Goa', state: 'Goa', country: 'India', lat: 15.2993, lng: 74.1240 },
  { city: 'Hyderabad', state: 'Telangana', country: 'India', lat: 17.3850, lng: 78.4867 },
  { city: 'Kolkata', state: 'West Bengal', country: 'India', lat: 22.5726, lng: 88.3639 },
  { city: 'Mumbai', state: 'Maharashtra', country: 'India', lat: 19.0760, lng: 72.8777 },
  { city: 'Pune', state: 'Maharashtra', country: 'India', lat: 18.5204, lng: 73.8567 },
];

export default function LocationSelector({
  isOpen,
  onClose,
  currentCity,
  onLocationSelect
}: LocationSelectorProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState<LocationSuggestion[]>([]);
  const [popularCities, setPopularCities] = useState<Location[]>(POPULAR_CITIES);
  const [isLoading, setIsLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [recentSearches, setRecentSearches] = useState<Location[]>([]);
  const [predictions, setPredictions] = useState<google.maps.places.AutocompletePrediction[]>([]);
  const [debouncedValue, setDebouncedValue] = useState('');

  const searchTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const autocompleteServiceRef = useRef<google.maps.places.AutocompleteService | null>(null);
  const placesServiceRef = useRef<google.maps.places.PlacesService | null>(null);
  const modalBodyRef = useRef<HTMLDivElement>(null);

  const { getPlaceSuggestions, getPlaceDetails, setCurrentLocation, refreshCurrentLocation } = useLocation();

  // Initialize Google Maps services
  useEffect(() => {
    const initGoogleServices = () => {
      if (window.google && window.google.maps) {
        try {
          autocompleteServiceRef.current = new google.maps.places.AutocompleteService();
          const dummyDiv = document.createElement('div');
          placesServiceRef.current = new google.maps.places.PlacesService(dummyDiv);

          console.log('Google Maps services initialized successfully');
        } catch (err) {
          console.error('Error initializing Google Maps services:', err);
        }
      }
    };

    if (window.google) {
      initGoogleServices();
    } else {
      const checkGoogle = setInterval(() => {
        if (window.google) {
          initGoogleServices();
          clearInterval(checkGoogle);
        }
      }, 100);
      setTimeout(() => {
        clearInterval(checkGoogle);
      }, 1000);
    }
  }, []);

  // Load recent searches from localStorage
  useEffect(() => {
    const savedSearches = localStorage.getItem('recentLocationSearches');
    if (savedSearches) {
      try {
        setRecentSearches(JSON.parse(savedSearches).slice(0, 5));
      } catch (error) {
        console.error('Error parsing recent searches:', error);
      }
    }
  }, []);

  // Focus search input when modal opens
  useEffect(() => {
    if (isOpen && searchInputRef.current) {
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 100);
    }
  }, [isOpen]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Debounce for input changes
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(searchQuery);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Fetch location predictions using Google Places Autocomplete
  useEffect(() => {
    if (!debouncedValue.trim() || !autocompleteServiceRef.current) {
      setPredictions([]);
      return;
    }

    const fetchPredictions = () => {
      autocompleteServiceRef.current!.getPlacePredictions(
        {
          input: debouncedValue,
          types: ['(cities)'],
          componentRestrictions: { country: 'in' }
        },
        (preds, status) => {
          if (status === google.maps.places.PlacesServiceStatus.OK && preds) {
            setPredictions(preds);
          } else {
            autocompleteServiceRef.current!.getPlacePredictions(
              {
                input: debouncedValue,
                componentRestrictions: { country: 'in' }
              },
              (fallbackPreds, fallbackStatus) => {
                if (fallbackStatus === google.maps.places.PlacesServiceStatus.OK && fallbackPreds) {
                  setPredictions(fallbackPreds);
                } else {
                  setPredictions([]);
                  console.log('No predictions found:', fallbackStatus);
                }
              }
            );
          }
        }
      );
    };

    fetchPredictions();
  }, [debouncedValue]);

  // Save to recent searches
  const saveToRecentSearches = useCallback((location: Location) => {
    const updatedSearches = [
      location,
      ...recentSearches.filter(item => item.place_id !== location.place_id)
    ].slice(0, 5);

    setRecentSearches(updatedSearches);
    localStorage.setItem('recentLocationSearches', JSON.stringify(updatedSearches));
  }, [recentSearches]);

  // Clear all recent searches
  const clearRecentSearches = useCallback(() => {
    setRecentSearches([]);
    localStorage.removeItem('recentLocationSearches');
  }, []);

  // Clear individual recent search
  const clearIndividualRecentSearch = useCallback((placeId: string, event: React.MouseEvent) => {
    event.stopPropagation();

    const updatedSearches = recentSearches.filter(item => item.place_id !== placeId);
    setRecentSearches(updatedSearches);

    if (updatedSearches.length === 0) {
      localStorage.removeItem('recentLocationSearches');
    } else {
      localStorage.setItem('recentLocationSearches', JSON.stringify(updatedSearches));
    }
  }, [recentSearches]);

  // Extract city name from address components
  const extractCityName = useCallback((addressComponents: google.maps.GeocoderAddressComponent[]) => {
    let city = '';
    let state = '';

    for (const component of addressComponents) {
      const types = component.types;

      if (types.includes('locality')) {
        city = component.long_name;
      } else if (types.includes('administrative_area_level_2')) {
        if (!city) city = component.long_name;
      } else if (types.includes('administrative_area_level_1')) {
        state = component.long_name;
      } else if (types.includes('sublocality')) {
        if (!city) city = component.long_name;
      }
    }

    return { city, state };
  }, []);

  // UPDATED: Handle location selection from Google Places predictions
  const handleSelect = useCallback((placeId: string) => {
    if (!placesServiceRef.current) return;

    setIsLoading(true);
    placesServiceRef.current.getDetails(
      {
        placeId,
        fields: ["geometry", "formatted_address", "name", "address_components"]
      },
      (place, status) => {
        if (status === google.maps.places.PlacesServiceStatus.OK && place?.geometry?.location) {
          const lat = place.geometry.location.lat();
          const lng = place.geometry.location.lng();

          let cityName = place.name || 'Unknown City';
          let stateName = '';

          // Extract proper city and state names from address components
          if (place.address_components) {
            const { city, state } = extractCityName(place.address_components);
            if (city) cityName = city;
            if (state) stateName = state;
          }

          const locationDetails: Location = {
            city: cityName,
            state: stateName,
            country: 'India',
            lat: lat,
            lng: lng,
            formatted_address: place.formatted_address,
            place_id: placeId
          };

          // UPDATE: Update global location state
          setCurrentLocation(locationDetails);
          saveToRecentSearches(locationDetails);
          onLocationSelect(locationDetails);
          setSearchQuery('');
          setShowSuggestions(false);
        } else {
          console.error("Failed to get place details", status);
        }
        setIsLoading(false);
      }
    );
  }, [setCurrentLocation, saveToRecentSearches, onLocationSelect, extractCityName]);

  const handlePopularCitySelect = useCallback((location: Location) => {
    // UPDATE: Update global location state for popular cities too
    setCurrentLocation(location);
    saveToRecentSearches(location);
    onLocationSelect(location);
    setSearchQuery('');
    setShowSuggestions(false);
  }, [setCurrentLocation, saveToRecentSearches, onLocationSelect]);

  // UPDATED: Enhanced current location detection with proper city name extraction
  const handleDetectLocation = useCallback(() => {
    if (navigator.geolocation) {
      setIsLoading(true);
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;

          // Reverse geocode to get proper city name
          if (window.google && window.google.maps) {
            const geocoder = new google.maps.Geocoder();
            const latlng = new google.maps.LatLng(latitude, longitude);

            geocoder.geocode({ location: latlng }, (results, status) => {
              if (status === 'OK' && results && results[0]) {
                const address = results[0].formatted_address;
                const addressComponents = results[0].address_components;

                // Extract city name from address components
                let cityName = 'Unknown City';
                let stateName = '';

                if (addressComponents) {
                  const { city, state } = extractCityName(addressComponents);
                  if (city) {
                    cityName = city;
                  } else {
                    // Fallback: use the first part of formatted address
                    cityName = address.split(',')[0] || 'Current Location';
                  }
                  if (state) stateName = state;
                }

                const currentLocation: Location = {
                  city: cityName,
                  state: stateName,
                  country: 'India',
                  lat: latitude,
                  lng: longitude,
                  formatted_address: address,
                  place_id: `current_${Date.now()}`
                };

                // UPDATE: Update global location state
                setCurrentLocation(currentLocation);
                saveToRecentSearches(currentLocation);
                onLocationSelect(currentLocation);
              } else {
                // Fallback if reverse geocoding fails
                const currentLocation: Location = {
                  city: 'Unknown Location',
                  state: '',
                  country: 'India',
                  lat: latitude,
                  lng: longitude,
                  formatted_address: 'Unable to detect city name',
                  place_id: `current_${Date.now()}`
                };
                // UPDATE: Update global location state
                setCurrentLocation(currentLocation);
                saveToRecentSearches(currentLocation);
                onLocationSelect(currentLocation);
              }
              setIsLoading(false);
            });
          } else {
            // Fallback without Google Maps
            const currentLocation: Location = {
              city: 'Unknown Location',
              state: '',
              country: 'India',
              lat: latitude,
              lng: longitude,
              formatted_address: 'Google Maps not available',
              place_id: `current_${Date.now()}`
            };
            // UPDATE: Update global location state
            setCurrentLocation(currentLocation);
            saveToRecentSearches(currentLocation);
            onLocationSelect(currentLocation);
            setIsLoading(false);
          }
        },
        (error) => {
          console.error('Error getting location:', error);

          // Show appropriate error message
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

          // You can show a toast or alert here
          console.error('Geolocation error:', errorMessage);
          setIsLoading(false);
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 300000 // 5 minutes cache
        }
      );
    } else {
      console.error('Geolocation is not supported by this browser.');
      setIsLoading(false);
    }
  }, [setCurrentLocation, saveToRecentSearches, onLocationSelect, extractCityName]);

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest('.search-container') && !target.closest('.suggestions-dropdown')) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Clear search and close suggestions
  const handleClearSearch = useCallback(() => {
    setSearchQuery('');
    setPredictions([]);
    setShowSuggestions(false);
  }, []);

  // Handle input change
  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setShowSuggestions(true);
  }, []);

  // Handle input focus
  const handleInputFocus = useCallback(() => {
    setShowSuggestions(true);
  }, []);

  if (!isOpen) return null;

  return (
    <div className={`modal fade ${isOpen ? 'show' : ''}`} style={{ display: isOpen ? 'block' : 'none', backgroundColor: 'rgba(0,0,0,0.5)' }} tabIndex={-1} aria-labelledby="locationModalLabel" aria-hidden="true">
      <div className="modal-dialog modal-dialog-centered modal-lg">
        <div className="modal-content border-0 shadow-lg" style={{ maxHeight: '90vh', overflow: 'hidden' }}>
          {/* Modal Header */}
          <div className="modal-header bg-white border-bottom px-4 py-4 d-flex justify-content-between align-items-center">
            <h4 className="modal-title fw-bold text-dark mb-0 fs-5" id="locationModalLabel">Select Location</h4>
            <button
              type="button"
              className="btn-close"
              onClick={onClose}
              aria-label="Close"
            ></button>
          </div>

          {/* Modal Body with Scroll */}
          <div
            ref={modalBodyRef}
            className="modal-body p-4"
            style={{
              overflowY: 'auto',
              maxHeight: 'calc(90vh - 120px)',
              scrollBehavior: 'smooth'
            }}
          >
            {/* Search Input */}
            <div className="row mb-4">
              <div className="col-12 search-container">
                <div className="form-group position-relative mb-0">
                  <input
                    ref={searchInputRef}
                    type="search"
                    className="form-control fw-medium ps-5 py-3 border border-2"
                    placeholder="Search city, area or locality..."
                    value={searchQuery}
                    onChange={handleInputChange}
                    onFocus={handleInputFocus}
                    style={{ borderRadius: '12px', fontSize: '16px' }}
                  />
                  <span className="position-absolute top-50 start-0 translate-middle text-muted ms-4">
                    <BsSearch className="opacity-75" />
                  </span>

                  {/* Clear search button */}
                  {searchQuery && (
                    <button
                      type="button"
                      className="btn btn-sm position-absolute top-50 end-0 translate-middle-y me-3"
                      onClick={handleClearSearch}
                      style={{ background: 'transparent', border: 'none' }}
                    >
                      <BsX size={18} className="text-muted" />
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Google Places Predictions Dropdown */}
            {showSuggestions && searchQuery && predictions.length > 0 && (
              <div className="suggestions-dropdown position-relative mb-4">
                <div className="card border-0 shadow-sm">
                  <div className="card-body p-0">
                    <div className="px-3 py-2 border-bottom bg-light">
                      <small className="text-muted fw-semibold">SUGGESTIONS</small>
                    </div>
                    <div className="py-2">
                      {predictions.slice(0, 8).map((prediction, index) => (
                        <button
                          key={prediction.place_id}
                          className="btn btn-light w-100 text-start border-0 rounded-0 py-3 px-4 d-flex align-items-center hover-bg"
                          onClick={() => handleSelect(prediction.place_id)}
                          style={{ borderBottom: '1px solid #f8f9fa' }}
                          disabled={isLoading}
                        >
                          <BsGeoAlt className="text-primary me-3 flex-shrink-0 fs-5" />
                          <div className="flex-grow-1">
                            <div className="fw-semibold text-dark fs-6 mb-1">
                              {prediction.structured_formatting.main_text}
                            </div>
                            <div className="text-muted small">
                              {prediction.structured_formatting.secondary_text}
                            </div>
                          </div>
                          {isLoading && (
                            <div className="spinner-border spinner-border-sm text-primary" role="status">
                              <span className="visually-hidden">Loading...</span>
                            </div>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Show loading or no results */}
            {showSuggestions && searchQuery && predictions.length === 0 && (
              <div className="suggestions-dropdown position-relative mb-4">
                <div className="card border-0 shadow-sm">
                  <div className="card-body p-4 text-center text-muted">
                    {debouncedValue === searchQuery ? (
                      <>
                        <BsSearch className="fs-1 mb-2 opacity-50" />
                        <div className="fw-medium">No locations found</div>
                        <small>Try searching with different keywords</small>
                      </>
                    ) : (
                      <div className="d-flex align-items-center justify-content-center">
                        <div className="spinner-border spinner-border-sm me-2" role="status">
                          <span className="visually-hidden">Loading...</span>
                        </div>
                        Searching locations...
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Current Location Button */}
            {!searchQuery && (
              <div className="row mb-4">
                <div className="col-12">
                  <button
                    onClick={handleDetectLocation}
                    disabled={isLoading}
                    className="btn btn-outline-primary w-100 d-flex align-items-center justify-content-center gap-3 py-3 border-2"
                    style={{ borderRadius: '12px', fontWeight: '500' }}
                  >
                    {isLoading ? (
                      <>
                        <div className="spinner-border spinner-border-sm me-2" role="status">
                          <span className="visually-hidden">Loading...</span>
                        </div>
                        Detecting Location...
                      </>
                    ) : (
                      <>
                        <BsCrosshair2 className="fs-5" />
                        <span className="fw-medium">Use Current Location</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            {/* Recent Searches with Clear Option */}
            {recentSearches.length > 0 && !searchQuery && (
              <div className="row mb-4">
                <div className="col-12">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <h6 className="fw-semibold text-dark d-flex align-items-center mb-0">
                      <BsClock className="me-2 text-muted" />
                      Recent Searches
                    </h6>
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-danger d-flex align-items-center gap-1"
                      onClick={clearRecentSearches}
                      title="Clear all recent searches"
                    >
                      <BsTrash size={12} />
                      <span>Clear All</span>
                    </button>
                  </div>
                  <div className="row g-2">
                    {recentSearches.map((location, index) => (
                      <div key={location.place_id || index} className="col-12">
                        <div
                          role="button"
                          tabIndex={0}
                          className="btn btn-light w-100 text-start border py-3 px-4 d-flex align-items-center justify-content-between hover-bg position-relative"
                          onClick={() => handlePopularCitySelect(location)}
                          style={{ borderRadius: '10px', cursor: "pointer" }}
                        >
                          <div className="d-flex align-items-center flex-grow-1">
                            <BsGeoAlt className="text-muted me-3 flex-shrink-0" />
                            <div className="text-start flex-grow-1">
                              <div className="fw-medium text-dark">{location.city}</div>
                              {location.state && (
                                <div className="text-muted small">{location.state}</div>
                              )}
                            </div>
                          </div>

                          <div className="d-flex align-items-center gap-2">
                            {currentCity === location.city && (
                              <BsCheck className="text-primary flex-shrink-0 fs-5" />
                            )}

                            {/* REMOVE BUTTON */}
                            <button
                              type="button"
                              className="btn btn-sm btn-outline-secondary border-0 p-1"
                              onClick={(e) => {
                                e.stopPropagation(); // prevent parent click
                                clearIndividualRecentSearch(location.place_id!, e);
                              }}
                              title="Remove this location"
                              style={{
                                minWidth: '24px',
                                minHeight: '24px',
                                borderRadius: '4px'
                              }}
                            >
                              <BsX size={14} />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Popular Cities */}
            {!searchQuery && (
              <div className="row">
                <div className="col-12">
                  <h6 className="fw-semibold mb-3 text-dark d-flex align-items-center">
                    <BsStarFill className="me-2 text-warning" />
                    Popular Cities
                  </h6>
                  <div className="row g-3">
                    {popularCities.map((location, index) => (
                      <div key={index} className="col-md-6">
                        <div
                          className={`card h-100 transition-all cursor-pointer ${currentCity === location.city ? 'border-primary border-2' : 'border'}`}
                          onClick={() => handlePopularCitySelect(location)}
                          style={{
                            cursor: 'pointer',
                            borderRadius: '12px',
                            transition: 'all 0.2s ease'
                          }}
                        >
                          <div className="card-body py-3">
                            <div className="d-flex justify-content-between align-items-center">
                              <div className="flex-grow-1">
                                <h6 className="card-title fw-semibold mb-1 text-dark">{location.city}</h6>
                                <p className="card-text text-muted small mb-0">{location.state}</p>
                              </div>
                              {currentCity === location.city && (
                                <BsCheck className="text-primary flex-shrink-0 fs-5" />
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}