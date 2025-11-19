'use client';
import React, { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
import ThemNavbar from '../navbar/them-navbar';
import ListSidebarOne from '../advance-search-filter-list';
import FooterTop from '../footer-top';
import Footer from '../footer/footer';
import BackToTop from '../back-to-top';
import { getBusinessesListByAdvancedFilter } from '@/app/services/endUser-services';
import NavbarLight from '../navbar/navbar-light';
import { BsGeoAlt, BsPatchCheckFill, BsSearch, BsStar, BsStarFill, BsSuitHeart, BsSuitHeartFill, BsTelephone } from 'react-icons/bs';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa6';
import { IconType } from 'react-icons';
import Image from 'next/image';
import { BiGitCompare } from 'react-icons/bi';
import { Tooltip } from 'react-tooltip';
import 'react-tooltip/dist/react-tooltip.css';
import { Autocomplete } from '@react-google-maps/api';
import formatSlug from '@/lib/format-slug';
import { MapComponent } from '@/google-maps/component/map';
import { CreateFavourite, GetfavouriteListByUserId } from '@/app/services/admin-services';
import { useRouter } from 'next/navigation';
import { useSearchParams } from 'next/navigation';

interface ListData {
  id: string;
  name: string;
  description: string;
  businessTypeId: string;
  businessTypeName: string;
  backgroundImage: string;
  phoneNumber: string;
  averageRattings: number;
  noOfUsers: number;
  logoImageUrl: string;
  address: {
    address: string;
    city: string;
    stateId: string;
    countryId: string;
    zipcode: string;
    longitude: number;
    latitude: number;
  };
  businessName: string;
  distance?: number;
}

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
  distance?: number;
}

interface FilterState {
  name?: string;
  categoryId?: string[];
  rating?: number;
  features?: string[];
  latitude?: number;
  longitude?: number;
  minDistanceKm?: number;
  maxDistanceKm?: number;
  minPrice?: number;
  maxPrice?: number;
  pageNumber: number;
  searchLocation?: string;
}

export default function SortingListing() {
  const getUrl = (name: string) => `/business-listing-details/${formatSlug(name)}`;
  const [markers, setMarkers] = useState<MarkerType[]>([]);
  const autocompleteRef = useRef<google.maps.places.Autocomplete | null>(null);
  const [businesses, setBusinesses] = useState<ListData[]>([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [locationQuery, setLocationQuery] = useState('');
  const [showPredictions, setShowPredictions] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const autocompleteServiceRef = useRef<google.maps.places.AutocompleteService | null>(null);
  const placesServiceRef = useRef<google.maps.places.PlacesService | null>(null);
  const [predictions, setPredictions] = useState<google.maps.places.AutocompletePrediction[]>([]);
  const [debouncedValue, setDebouncedValue] = useState('');
  const [userDetails, setUserDetails] = useState<any>(null);
  const [favourites, setFavourites] = useState<string[]>([]);
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number; address: string } | null>(null);
  const [selectedLocation, setSelectedLocation] = useState<{ lat: number; lng: number; address: string } | null>(null);
  const [locationLoading, setLocationLoading] = useState(true);

  const router = useRouter();
  const searchParams = useSearchParams();
  const query = searchParams.get('q');

  const [filters, setFilters] = useState<FilterState>({
    pageNumber: 1
  });

  // Get user's current location and reverse geocode to get city name
  useEffect(() => {
    const getCurrentLocation = () => {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          async (position) => {
            const { latitude, longitude } = position.coords;

            try {
              // Reverse geocode to get city name
              const cityName = await reverseGeocode(latitude, longitude);
              const currentLocation = {
                lat: latitude,
                lng: longitude,
                address: cityName || 'Your Location'
              };

              setUserLocation(currentLocation);
              setSelectedLocation(currentLocation);
              setInputValue(cityName || 'Your Location');
              setLocationLoading(false);

              // Set initial filters with geolocation
              const initialFilters = {
                ...filters,
                latitude: latitude,
                longitude: longitude,
                searchLocation: cityName || 'Your Location',
                pageNumber: 1
              };
              setFilters(initialFilters);

              // Trigger initial search with geolocation
              fetchBusinesses(initialFilters);
            } catch (error) {
              console.log('Reverse geocoding error:', error);
              // Fallback to coordinates if reverse geocoding fails
              const currentLocation = {
                lat: latitude,
                lng: longitude,
                address: 'Your Location'
              };

              setUserLocation(currentLocation);
              setSelectedLocation(currentLocation);
              setInputValue('Your Location');
              setLocationLoading(false);

              const initialFilters = {
                ...filters,
                latitude: latitude,
                longitude: longitude,
                searchLocation: 'Your Location',
                pageNumber: 1
              };
              setFilters(initialFilters);
              fetchBusinesses(initialFilters);
            }
          },
          async (error) => {
            console.log('Geolocation error:', error);
            // Fallback to IP-based location or default location
            try {
              const fallbackLocation = await getFallbackLocation();
              setUserLocation(fallbackLocation);
              setSelectedLocation(fallbackLocation);
              setInputValue(fallbackLocation.address);
              setLocationLoading(false);

              const initialFilters = {
                ...filters,
                latitude: fallbackLocation.lat,
                longitude: fallbackLocation.lng,
                searchLocation: fallbackLocation.address,
                pageNumber: 1
              };
              setFilters(initialFilters);
              fetchBusinesses(initialFilters);
            } catch (fallbackError) {
              console.log('Fallback location error:', fallbackError);
              // Final fallback to default coordinates
              const defaultLocation = {
                lat: 20.5937, // India coordinates
                lng: 78.9629,
                address: 'India'
              };
              setUserLocation(defaultLocation);
              setSelectedLocation(defaultLocation);
              setInputValue('India');
              setLocationLoading(false);

              const initialFilters = {
                ...filters,
                latitude: defaultLocation.lat,
                longitude: defaultLocation.lng,
                searchLocation: 'India',
                pageNumber: 1
              };
              setFilters(initialFilters);
              fetchBusinesses(initialFilters);
            }
          },
          {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 300000 // 5 minutes cache
          }
        );
      } else {
        console.log("Geolocation is not supported by this browser.");
        const defaultLocation = {
          lat: 20.5937,
          lng: 78.9629,
          address: 'India'
        };
        setUserLocation(defaultLocation);
        setSelectedLocation(defaultLocation);
        setInputValue('India');
        setLocationLoading(false);

        const initialFilters = {
          ...filters,
          latitude: defaultLocation.lat,
          longitude: defaultLocation.lng,
          searchLocation: 'India',
          pageNumber: 1
        };
        setFilters(initialFilters);
        fetchBusinesses(initialFilters);
      }
    };

    getCurrentLocation();
  }, []); // Empty dependency array - runs only on mount

  // Reverse geocode coordinates to get city name
  const reverseGeocode = async (lat: number, lng: number): Promise<string> => {
    return new Promise((resolve, reject) => {
      if (!window.google || !window.google.maps) {
        reject(new Error('Google Maps not loaded'));
        return;
      }

      const geocoder = new google.maps.Geocoder();
      const latlng = new google.maps.LatLng(lat, lng);

      geocoder.geocode({ location: latlng }, (results, status) => {
        if (status === 'OK' && results && results[0]) {
          // Extract city name from address components
          const addressComponents = results[0].address_components;
          let city = '';
          let state = '';
          let country = '';

          for (const component of addressComponents) {
            const types = component.types;

            if (types.includes('locality') || types.includes('sublocality')) {
              city = component.long_name;
            } else if (types.includes('administrative_area_level_1')) {
              state = component.long_name;
            } else if (types.includes('country')) {
              country = component.long_name;
            }
          }

          // Prefer city name, fallback to state, then country
          const locationName = city || state || country || results[0].formatted_address.split(',')[0];
          resolve(locationName);
        } else {
          reject(new Error(`Geocoding failed: ${status}`));
        }
      });
    });
  };

  // Fallback location using IP-based geolocation
  const getFallbackLocation = async (): Promise<{ lat: number; lng: number; address: string }> => {
    try {
      const response = await fetch('https://ipapi.co/json/');
      const data = await response.json();

      return {
        lat: data.latitude,
        lng: data.longitude,
        address: data.city || data.region || data.country_name || 'Your Location'
      };
    } catch (error) {
      console.log('IP-based location failed:', error);
      throw error;
    }
  };

  // Debounce for input changes
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(inputValue);
    }, 300);

    return () => clearTimeout(timer);
  }, [inputValue]);

  // Initialize Google Maps services
  useEffect(() => {
    if (!window.google) return;

    if (!autocompleteServiceRef.current) {
      autocompleteServiceRef.current = new window.google.maps.places.AutocompleteService();
    }

    if (!placesServiceRef.current) {
      const dummyDiv = document.createElement('div');
      placesServiceRef.current = new window.google.maps.places.PlacesService(dummyDiv);
    }
  }, []);

  // Fetch location predictions
  useEffect(() => {
    if (!debouncedValue || !autocompleteServiceRef.current) {
      setPredictions([]);
      return;
    }

    const fetchPredictions = async () => {
      autocompleteServiceRef.current!.getPlacePredictions({ input: debouncedValue }, (preds, status) => {
        if (status === window.google.maps.places.PlacesServiceStatus.OK && preds) {
          setPredictions(preds);
        } else {
          setPredictions([]);
        }
      });
    };

    fetchPredictions();
  }, [debouncedValue]);

  // Debounce function
  const debounce = <F extends (...args: any[]) => any>(func: F, delay: number) => {
    let timer: NodeJS.Timeout;
    return (...args: Parameters<F>): void => {
      clearTimeout(timer);
      timer = setTimeout(() => func(...args), delay);
    };
  };

  // Handle location selection from predictions - This updates the selected location
  const handleSelect = (placeId: string) => {
    if (!placesServiceRef.current) return;

    placesServiceRef.current.getDetails(
      {
        placeId,
        fields: ["geometry", "formatted_address", "name", "address_components"]
      },
      (place, status) => {
        if (status === window.google.maps.places.PlacesServiceStatus.OK && place?.geometry?.location) {
          const lat = place.geometry.location.lat();
          const lng = place.geometry.location.lng();

          // Extract city name from place details
          let locationName = place.formatted_address || place.name || 'Selected Location';

          // Try to get city name from address components
          if (place.address_components) {
            for (const component of place.address_components) {
              if (component.types.includes('locality') || component.types.includes('sublocality')) {
                locationName = component.long_name;
                break;
              } else if (component.types.includes('administrative_area_level_1')) {
                locationName = component.long_name;
                break;
              }
            }
          }

          const newLocation = { lat, lng, address: locationName };
          setSelectedLocation(newLocation);
          setInputValue(locationName);
          setShowPredictions(false);

          // Update filters with new location coordinates
          const newFilters = {
            ...filters,
            latitude: lat,
            longitude: lng,
            searchLocation: locationName,
            pageNumber: 1
          };
          setFilters(newFilters);
          setCurrentPage(1);

          // Trigger search with new location
          fetchBusinesses(newFilters);
        } else {
          console.error("Failed to get place details", status);
        }
      }
    );
  };

  // Clear location search - Revert to initial geolocation
  const clearLocationSearch = () => {
    setInputValue('');
    if (userLocation) {
      // Revert to initial geolocation
      setSelectedLocation(userLocation);
      setInputValue(userLocation.address);

      const newFilters = {
        ...filters,
        latitude: userLocation.lat,
        longitude: userLocation.lng,
        searchLocation: userLocation.address,
        pageNumber: 1
      };
      setFilters(newFilters);
      setCurrentPage(1);
      fetchBusinesses(newFilters);
    } else {
      // If no user location, clear completely
      setSelectedLocation(null);
      const newFilters = { ...filters };
      delete newFilters.latitude;
      delete newFilters.longitude;
      delete newFilters.searchLocation;
      setFilters(newFilters);
      setCurrentPage(1);
      fetchBusinesses(newFilters);
    }
  };

  // Use current location - This re-triggers geolocation with reverse geocoding
  const useCurrentLocation = () => {
    setLocationLoading(true);

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;

          try {
            // Reverse geocode to get city name
            const cityName = await reverseGeocode(latitude, longitude);
            const currentLocation = {
              lat: latitude,
              lng: longitude,
              address: cityName || 'Your Location'
            };

            setUserLocation(currentLocation);
            setSelectedLocation(currentLocation);
            setInputValue(cityName || 'Your Location');
            setLocationLoading(false);

            const newFilters = {
              ...filters,
              latitude: latitude,
              longitude: longitude,
              searchLocation: cityName || 'Your Location',
              pageNumber: 1
            };
            setFilters(newFilters);
            setCurrentPage(1);
            fetchBusinesses(newFilters);
          } catch (error) {
            console.log('Reverse geocoding error:', error);
            // Fallback to coordinates
            const currentLocation = {
              lat: latitude,
              lng: longitude,
              address: 'Your Location'
            };

            setUserLocation(currentLocation);
            setSelectedLocation(currentLocation);
            setInputValue('Your Location');
            setLocationLoading(false);

            const newFilters = {
              ...filters,
              latitude: latitude,
              longitude: longitude,
              searchLocation: 'Your Location',
              pageNumber: 1
            };
            setFilters(newFilters);
            setCurrentPage(1);
            fetchBusinesses(newFilters);
          }
        },
        (error) => {
          console.log('Geolocation error:', error);
          setLocationLoading(false);
          alert('Unable to access your current location. Please check your browser permissions.');
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0 // Force fresh location
        }
      );
    }
  };

  // Fetch businesses based on current filters with proper payload
  const fetchBusinesses = useCallback(async (newFilters?: Partial<FilterState>) => {
    setLoading(true);
    try {
      const queryFilters = { ...filters, ...newFilters };

      // Add search query to filters if exists
      if (searchQuery.trim()) {
        queryFilters.name = searchQuery;
      }

      // Clean filter object - remove undefined values and empty arrays
      const cleanFilters: any = {
        pageNumber: queryFilters.pageNumber || 1
      };

      // Add filters only if they have values
      if (queryFilters.name) cleanFilters.name = queryFilters.name;
      if (queryFilters.categoryId && queryFilters.categoryId.length > 0) cleanFilters.categoryId = queryFilters.categoryId;
      if (queryFilters.rating) cleanFilters.rating = queryFilters.rating;
      if (queryFilters.features && queryFilters.features.length > 0) cleanFilters.features = queryFilters.features;
      if (queryFilters.latitude) cleanFilters.latitude = queryFilters.latitude;
      if (queryFilters.longitude) cleanFilters.longitude = queryFilters.longitude;
      if (queryFilters.minDistanceKm) cleanFilters.minDistanceKm = queryFilters.minDistanceKm;
      if (queryFilters.maxDistanceKm) cleanFilters.maxDistanceKm = queryFilters.maxDistanceKm;
      if (queryFilters.minPrice) cleanFilters.minPrice = queryFilters.minPrice;
      if (queryFilters.maxPrice) cleanFilters.maxPrice = queryFilters.maxPrice;
      if (queryFilters.searchLocation) cleanFilters.searchLocation = queryFilters.searchLocation;

      console.log('Fetching with cleaned filters:', cleanFilters);
      const response = await getBusinessesListByAdvancedFilter(cleanFilters);

      if (response?.isSuccessful && response.data) {
        setBusinesses(response.data);

        // Convert stores -> MarkerType[]
        const mappedMarkers: MarkerType[] = response.data.map((store: any) => ({
          id: store.id?.toString() || "",
          position: {
            lat: parseFloat(store.address.latitude),
            lng: parseFloat(store.address.longitude),
          },
          title: store.name || "Unknown",
          address: store.address.city || "",
          phone: store.phoneNumber || "",
          image: store.backgroundImage || null,
          category: store.businessTypeName || "",
          reviewsCount: store.averageRattings || 0,
          distance: store.distance || undefined,
        }));
        setMarkers(mappedMarkers);

        // Pagination
        if (response.pagination) {
          setTotalPages(Math.ceil(response.pagination.total / response.pagination.pageSize));
        } else {
          setTotalPages(response.data.length === 0 ? 1 : Math.max(1, Math.ceil(response.data.length / 8)));
        }
      } else {
        setBusinesses([]);
        setMarkers([]);
      }
    } catch (error) {
      console.error('Failed to fetch businesses:', error);
      setBusinesses([]);
      setMarkers([]);
    } finally {
      setLoading(false);
    }
  }, [filters, searchQuery]);

  // Debounced version of fetchBusinesses
  const debouncedFetchBusinesses = useCallback(debounce(fetchBusinesses, 500), [fetchBusinesses]);

  // Handle pagination
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    const newFilters = { ...filters, pageNumber: page };
    setFilters(newFilters);
    fetchBusinesses(newFilters);
  };

  // Handle search from search bar
  const handleSearch = () => {
    const newFilters = { ...filters, pageNumber: 1 };
    setCurrentPage(1);
    setFilters(newFilters);
    fetchBusinesses(newFilters);
  };

  // Handle filter changes from sidebar
  const handleFiltersChange = useCallback((newFilters: any) => {
    const updatedFilters: FilterState = {
      pageNumber: 1,
      // Always preserve the current location
      ...(filters.latitude && { latitude: filters.latitude }),
      ...(filters.longitude && { longitude: filters.longitude }),
      ...(filters.searchLocation && { searchLocation: filters.searchLocation }),
    };

    // Add new filters if they exist
    if (newFilters.rating && newFilters.rating !== 'all') {
      updatedFilters.rating = parseInt(newFilters.rating);
    }

    if (newFilters.categories && Array.isArray(newFilters.categories) && newFilters.categories.length > 0) {
      updatedFilters.categoryId = newFilters.categories;
    }

    if (newFilters.amenities && Array.isArray(newFilters.amenities) && newFilters.amenities.length > 0) {
      updatedFilters.features = newFilters.amenities;
    }

    if (newFilters.searchTerm && newFilters.searchTerm.trim() !== '') {
      updatedFilters.name = newFilters.searchTerm.trim();
    }

    // Price range
    if (newFilters.priceRange && Array.isArray(newFilters.priceRange) && newFilters.priceRange.length === 2) {
      if (newFilters.priceRange[0] !== undefined && newFilters.priceRange[0] !== 0) {
        updatedFilters.minPrice = newFilters.priceRange[0];
      }
      if (newFilters.priceRange[1] !== undefined && newFilters.priceRange[1] !== 20000) {
        updatedFilters.maxPrice = newFilters.priceRange[1];
      }
    }

    // Distance range (only applicable if location is set)
    if (filters.latitude && filters.longitude && newFilters.distanceRange &&
      Array.isArray(newFilters.distanceRange) && newFilters.distanceRange.length === 2) {
      if (newFilters.distanceRange[0] !== undefined && newFilters.distanceRange[0] !== 0) {
        updatedFilters.minDistanceKm = newFilters.distanceRange[0];
      }
      if (newFilters.distanceRange[1] !== undefined && newFilters.distanceRange[1] !== 50) {
        updatedFilters.maxDistanceKm = newFilters.distanceRange[1];
      }
    }

    console.log('Applying filters with location context:', {
      location: selectedLocation?.address,
      filters: updatedFilters
    });

    setCurrentPage(1);
    setFilters(updatedFilters);
    fetchBusinesses(updatedFilters);
  }, [filters, selectedLocation, fetchBusinesses]);

  // Handle sorting
  const handleSort = (criteria: string) => {
    let sorted = [...businesses];

    switch (criteria) {
      case 'highestRated':
        sorted.sort((a, b) => b.averageRattings - a.averageRattings);
        break;
      case 'mostReviewed':
        sorted.sort((a, b) => b.noOfUsers - a.noOfUsers);
        break;
      case 'aToZ':
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'zToA':
        sorted.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case 'nearest':
        if (filters.latitude && filters.longitude) {
          sorted.sort((a, b) => (a.distance || 0) - (b.distance || 0));
        }
        break;
      default:
        break;
    }

    setBusinesses(sorted);
  };

  // Generate page numbers for pagination
  const generatePageNumbers = () => {
    const pages = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 5; i++) {
          pages.push(i);
        }
      } else if (currentPage >= totalPages - 2) {
        for (let i = totalPages - 4; i <= totalPages; i++) {
          pages.push(i);
        }
      } else {
        for (let i = currentPage - 2; i <= currentPage + 2; i++) {
          pages.push(i);
        }
      }
    }

    return pages;
  };

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<BsStarFill className="text-warning" key={`full-${i}`} />);
    }

    if (hasHalfStar) {
      stars.push(<BsStarFill className="text-warning" key="half" />);
    }

    const emptyStars = 5 - stars.length;
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<BsStar className="text-warning" key={`empty-${i}`} />);
    }

    return stars;
  }

  const onLocationSelect = (event: any) => {
    console.log(event);
  }

  // Load favourites on mount
  useEffect(() => {
    const storedDetails = localStorage.getItem('UserDetails');
    if (storedDetails) {
      const parsed = JSON.parse(storedDetails);
      setUserDetails(parsed);

      GetfavouriteListByUserId().then((res) => {
        const favIds = (res?.data || []).map((fav: any) => fav.businessId);
        setFavourites(favIds);
      });
    }
  }, []);

  const isFavourite = (id: string) => favourites.includes(id);

  const handleFavourite = async (storeId: string) => {
    if (!userDetails) {
      router.push('/login');
      return;
    }

    const currentlyFav = isFavourite(storeId);

    try {
      const payload = {
        businessId: storeId,
        isFav: !currentlyFav,
      };

      await CreateFavourite(payload);

      setFavourites((prev) =>
        currentlyFav ? prev.filter((id) => id !== storeId) : [...prev, storeId]
      );
    } catch (error) {
      console.error('Error updating favourite:', error);
    }
  };

  // Format distance display
  const formatDistance = (distance?: number) => {
    if (!distance) return null;
    return distance < 1 ? `${(distance * 1000).toFixed(0)}m` : `${distance.toFixed(1)}km`;
  };

  return (
    <>
      <NavbarLight />

      <div
        className="image-cover hero-banner overflow py-5"
        style={{
          backgroundImage: `url('/img/drink-bottle-2.jpg')`,
          backgroundColor: '#ffe8ee',
        }}
      >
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
                              <input
                                type="text"
                                className="form-control fs-6 fw-medium border-0"
                                placeholder="Store Name"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                              />
                            </div>
                          </div>
                        </div>
                        <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12 single-border">
                          <div className="form-group">
                            <div className="mobSearch d-flex align-items-center position-relative justify-content-start">
                              <div className="flexStart ps-2">
                                <span className="fw-semibold text-dark">Where</span>
                              </div>
                              <input
                                type="text"
                                className="form-control fs-6 fw-medium border-0"
                                placeholder="Enter City or Address"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                onFocus={(e) => setShowPredictions(true)}
                                onBlur={(e) => setTimeout(() => {
                                  setShowPredictions(false);
                                }, 300)}
                                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                              />

                              {/* Location action buttons */}
                              <div className="position-absolute end-0 top-50 translate-middle-y me-3 d-flex gap-1">
                                {inputValue && (
                                  <button
                                    type="button"
                                    className="btn btn-sm btn-outline-secondary border-0"
                                    onClick={clearLocationSearch}
                                    title="Clear location"
                                  >
                                    ×
                                  </button>
                                )}
                                <button
                                  type="button"
                                  className="btn btn-sm btn-outline-primary border-0"
                                  onClick={useCurrentLocation}
                                  title="Use my current location"
                                  disabled={locationLoading}
                                >
                                  {locationLoading ? (
                                    <div className="spinner-border spinner-border-sm" role="status">
                                      <span className="visually-hidden">Loading...</span>
                                    </div>
                                  ) : (
                                    <BsGeoAlt />
                                  )}
                                </button>
                              </div>

                              {predictions.length > 0 && showPredictions && (
                                <div
                                  className="list-group position-absolute w-100 shadow"
                                  style={{
                                    top: '100%',
                                    left: 0,
                                    maxHeight: '200px',
                                    overflowY: 'auto',
                                    zIndex: 9999
                                  }}
                                >
                                  {predictions.map((prediction) => (
                                    <button
                                      type="button"
                                      key={prediction.place_id}
                                      className="list-group-item list-group-item-action text-start"
                                      onClick={() => handleSelect(prediction.place_id)}
                                    >
                                      <span className='h6 d-block'>{prediction.structured_formatting.main_text} </span>
                                      <span className=''><small>{prediction.structured_formatting.secondary_text}</small></span>
                                    </button>
                                  ))}
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-xl-2 col-lg-3 col-md-12 col-sm-12">
                      <div className="form-group">
                        <button
                          type="button"
                          className="btn btn-primary rounded-pill full-width fw-medium"
                          onClick={handleSearch}
                          disabled={loading || locationLoading}
                        >
                          <BsSearch className="me-2" />
                          {loading ? 'Searching...' : 'Search'}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section>
        <div className="container">
          <div className="row g-4">
            <div className="col-xl-4 col-lg-4 col-md-12 col-sm-12">
              <ListSidebarOne
                onFiltersChange={handleFiltersChange}
                hasLocation={!!selectedLocation}
                currentLocation={selectedLocation}
              />
            </div>

            <div className="col-xl-8 col-lg-8 col-md-12 col-sm-12">
              <div className="row align-items-center justify-content-between mb-4">
                <div className="col-xl-5 col-lg-5 col-md-5 col-sm-6 col-6">
                  <div className="text-muted">
                    {businesses.length} {businesses.length === 1 ? 'business' : 'businesses'} found
                    {selectedLocation && (
                      <span className="ms-2">
                        near <strong>{selectedLocation.address}</strong>
                      </span>
                    )}
                  </div>
                </div>

                <div className="col-xl-5 col-lg-5 col-md-5 col-sm-6 col-6">
                  <div className="text-end">
                    <div className="dropdown d-inline-flex p-0">
                      <Link
                        href="#"
                        className="py-2 px-3 dropdown-toggle toogleDrops"
                        id="shortfilter"
                        data-bs-toggle="dropdown"
                        aria-expanded="false"
                      >
                        Sort Stores
                      </Link>
                      <div className="dropdown-menu border shadow-sm">
                        <ul className="card rounded-0 p-0">
                          <li><span className="dropdown-item" onClick={() => handleSort('default')}>Default Order</span></li>
                          <li><span className="dropdown-item" onClick={() => handleSort('highestRated')}>Highest Rated</span></li>
                          <li><span className="dropdown-item" onClick={() => handleSort('mostReviewed')}>Most Reviewed</span></li>
                          {selectedLocation && (
                            <li><span className="dropdown-item" onClick={() => handleSort('nearest')}>Nearest First</span></li>
                          )}
                          <li><span className="dropdown-item" onClick={() => handleSort('aToZ')}>A to Z</span></li>
                          <li><span className="dropdown-item" onClick={() => handleSort('zToA')}>Z to A</span></li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {loading ? (
                <div className="text-center py-5">
                  <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                  <p className="mt-3">Loading Stores...</p>
                </div>
              ) : (
                <div className="row align-items-center justify-content-center g-xl-4 g-3">
                  {businesses.length === 0 ? (
                    <div className="col-12 text-center py-5">
                      <p className="text-muted">No stores found matching your criteria.</p>
                      {selectedLocation && (
                        <button
                          className="btn btn-outline-primary mt-2"
                          onClick={clearLocationSearch}
                        >
                          Clear Location Filter
                        </button>
                      )}
                    </div>
                  ) : (
                    businesses.map((item: ListData, index: number) => (
                      <div className="col-xl-6 col-lg-6 col-md-6 col-sm-12 col-12" key={item.id}>
                        <div className="listingitem-container">
                          <div className="singlelisting-item">
                            <div className="listing-top-item">
                              <Link href={getUrl(item.name)} className="topLink">
                                <div className="position-absolute start-0 top-0 ms-3 mt-3 z-2">
                                  <div className="d-flex align-items-center justify-content-start gap-2">
                                    <span className="badge badge-xs text-uppercase listOpen">Open</span>
                                    {item.distance !== undefined && selectedLocation && (
                                      <span className="badge badge-xs text-uppercase listDistance bg-primary">
                                        {formatDistance(item.distance)}
                                      </span>
                                    )}
                                  </div>
                                </div>
                                <Image
                                  src={item.backgroundImage || '/img/black-bacardi.jpeg'}
                                  width={0}
                                  height={0}
                                  sizes="100vw"
                                  style={{ width: '100%', height: '250px', objectFit: 'cover' }}
                                  className="img-fluid"
                                  alt="Listing Image"
                                />
                              </Link>
                              <div className="position-absolute end-0 bottom-0 me-3 mb-3 z-2 flex gap-2">
                                <div className="row gap-2">
                                  <Link
                                    href={`/comparison-store?id=${item.id}`}
                                    className="bookmarkList"
                                    data-tooltip-id="compare-tooltip"
                                    data-tooltip-content="Compare Store"
                                  >
                                    <BiGitCompare />
                                  </Link>
                                  <Tooltip id="compare-tooltip" place="top" className="!bg-gray-900 !text-white px-3 py-2 rounded-md text-sm shadow-md" />

                                  <button
                                    onClick={() => handleFavourite(item.id)}
                                    className="bookmarkList bg-transparent border-0"
                                    data-tooltip-id="favorite-tooltip"
                                    data-tooltip-content={
                                      isFavourite(item.id) ? "Remove from favorite" : "Add to favorite"
                                    }
                                  >
                                    {isFavourite(item.id) ? (
                                      <BsSuitHeartFill className="text-danger" />
                                    ) : (
                                      <BsSuitHeart />
                                    )}
                                  </button>
                                  <Tooltip
                                    id="favorite-tooltip"
                                    place="top"
                                    className="!bg-gray-900 !text-white px-3 py-2 rounded-md text-sm shadow-md"
                                  />
                                </div>
                              </div>
                            </div>

                            <div className="listing-middle-item">
                              <div className="listing-avatar">
                                <Link href={getUrl(item.name)} className="avatarImg">
                                  <Image
                                    src={item.logoImageUrl || '/img/black-bacardi.jpeg'}
                                    width={0}
                                    height={0}
                                    sizes="100vw"
                                    style={{ width: '60px', height: '60px', objectFit: 'cover' }}
                                    className="img-fluid circle"
                                    alt="Avatar"
                                  />
                                </Link>
                              </div>
                              <div className="listing-details">
                                <h4 className="listingTitle">
                                  <Link href={getUrl(item.name)} className="titleLink">
                                    {item.name}
                                    <span className="verified">
                                      <BsPatchCheckFill className="bi bi-patch-check-fill m-0" />
                                    </span>
                                  </Link>
                                </h4>
                                <p className="text-muted small">{item.description?.substring(0, 50)}...</p>
                              </div>
                              <div className="listing-info-details">
                                <div className="d-flex align-items-center justify-content-start gap-4">
                                  {item.phoneNumber && (
                                    <div className="list-calls">
                                      <BsTelephone className="mb-0 me-2" />
                                      {item.phoneNumber}
                                    </div>
                                  )}
                                  <div className="list-distance">
                                    <BsGeoAlt className="mb-0 me-2" />
                                    {item.address.city}
                                    {item.distance !== undefined && selectedLocation && (
                                      <span className="ms-1 text-primary">
                                        ({formatDistance(item.distance)})
                                      </span>
                                    )}
                                  </div>
                                </div>
                              </div>
                            </div>

                            <div
                              className="listing-footer-item border-0"
                              style={{
                                padding: '15px 20px',
                                backgroundColor: '#f8f9fa',
                                borderTop: '1px solid #eee',
                              }}
                            >
                              <div className="d-flex align-items-center justify-content-between gap-2 w-100">
                                <div className="catdWraps">
                                  <Link href={getUrl(item.name)}
                                    className="d-flex align-items-center justify-content-start gap-2 text-decoration-none text-dark"
                                  >
                                    <span
                                      className="catIcon"
                                      style={{
                                        display: 'inline-flex',
                                        width: '32px',
                                        height: '32px',
                                        backgroundColor: '#e9ecef',
                                        borderRadius: '50%',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontSize: '16px',
                                      }}
                                    >
                                    </span>
                                    <span
                                      className="catTitle"
                                      style={{
                                        fontWeight: 500,
                                        fontSize: '15px',
                                      }}
                                    >
                                      {item.businessTypeName}
                                    </span>
                                  </Link>
                                </div>

                                <div className="listing-rates text-end d-flex flex-column align-items-end">
                                  <span className="d-flex align-items-center gap-1 text-sm" style={{ fontSize: '14px' }}>
                                    {renderStars(item.averageRattings)}
                                  </span>
                                  <span
                                    className="text-muted mt-2"
                                    style={{ fontSize: '13px', color: '#6c757d' }}
                                  >
                                    ({item.noOfUsers} Reviews)
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}

              {/* Pagination */}
              {businesses.length > 0 && (
                <div className="row align-items-center justify-content-center mt-5">
                  <div className="col-xl-12 col-lg-12 col-md-12">
                    <nav aria-label="Page navigation example">
                      <ul className="pagination justify-content-center">
                        <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                          <button
                            className="page-link"
                            onClick={() => handlePageChange(currentPage - 1)}
                            disabled={currentPage === 1}
                          >
                            <FaArrowLeft />
                          </button>
                        </li>

                        {generatePageNumbers().map((page) => (
                          <li
                            key={page}
                            className={`page-item ${currentPage === page ? 'active' : ''}`}
                          >
                            <button
                              className="page-link"
                              onClick={() => handlePageChange(page)}
                            >
                              {page}
                            </button>
                          </li>
                        ))}

                        <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                          <button
                            className="page-link"
                            onClick={() => handlePageChange(currentPage + 1)}
                            disabled={currentPage === totalPages}
                          >
                            <FaArrowRight />
                          </button>
                        </li>
                      </ul>
                    </nav>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <MapComponent
        markers={markers}
        onLocationSelect={onLocationSelect}
      />

      <FooterTop />
      <Footer />
      <BackToTop />
    </>
  );
}