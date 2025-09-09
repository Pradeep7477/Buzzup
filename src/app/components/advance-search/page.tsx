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
  businessName: string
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
  const router = useRouter();
  const searchParams = useSearchParams();
  const query = searchParams.get('q'); // Get the 'q' parameter

  const [filters, setFilters] = useState<FilterState>({
    pageNumber: 1
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(inputValue);
    }, 300); // 300ms debounce

    return () => clearTimeout(timer); // clear timer on unmount or change
  }, [inputValue]);

  useEffect(() => {
    if (!window.google) return;

    // Initialize services
    if (!autocompleteServiceRef.current) {
      autocompleteServiceRef.current = new window.google.maps.places.AutocompleteService();
    }

    if (!placesServiceRef.current) {
      // Use a dummy div to attach PlacesService (it requires an HTML node)
      const dummyDiv = document.createElement('div');
      placesServiceRef.current = new window.google.maps.places.PlacesService(dummyDiv);
    }
  }, []);

  useEffect(() => {
    if (!debouncedValue || !autocompleteServiceRef.current) {
      setPredictions([]);
      return;
    }

    const fetchPredictions = async () => {
      autocompleteServiceRef.current!.getPlacePredictions({ input: inputValue }, (preds, status) => {
        if (status === window.google.maps.places.PlacesServiceStatus.OK && preds) {
          setPredictions(preds);
          console.log(preds)
        } else {
          setPredictions([]);
        }
      });
    };

    fetchPredictions();
  }, [debouncedValue]);

  // Debounce function to prevent too many API calls
  const debounce = <F extends (...args: any[]) => any>(func: F, delay: number) => {
    let timer: NodeJS.Timeout;
    return (...args: Parameters<F>): void => {
      clearTimeout(timer);
      timer = setTimeout(() => func(...args), delay);
    };
  };
  // Fetch businesses based on current filters
  const fetchBusinesses = useCallback(async (newFilters?: Partial<FilterState>) => {
    setLoading(true);
    try {
      const queryFilters = { ...filters, ...newFilters };

      // Add search query to filters if exists
      if (searchQuery.trim()) {
        queryFilters.name = searchQuery;
      }

      // Special handling for clear filters case
      const isClearingFilters = queryFilters.rating === undefined &&
        queryFilters.categoryId === undefined &&
        queryFilters.features === undefined &&
        queryFilters.minPrice === undefined &&
        queryFilters.maxPrice === undefined &&
        queryFilters.minDistanceKm === undefined &&
        queryFilters.maxDistanceKm === undefined &&
        queryFilters.name === undefined;

      // Clean filter object based on whether we're clearing filters or not
      const cleanFilters = isClearingFilters
        ? {
          pageNumber: queryFilters.pageNumber || 1,
          latitude: queryFilters.latitude,
          longitude: queryFilters.longitude
        }
        : Object.fromEntries(
          Object.entries(queryFilters).filter(([key, value]) => {
            if (key === 'pageNumber') return true; // Always include pageNumber
            if (key === 'latitude') return true; // Always include latitude if present
            if (key === 'longitude') return true; // Always include longitude if present
            return value !== undefined && value !== null && value !== '' &&
              !(Array.isArray(value) && value.length === 0);
          })
        );

      // Ensure pageNumber is always present
      if (!cleanFilters.pageNumber) {
        cleanFilters.pageNumber = 1;
      }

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
        }));
        setMarkers(mappedMarkers); // ✅ maintain separate state for map markers

        // If pagination info is available in response
        if (response.pagination) {
          setTotalPages(Math.ceil(response.pagination.total / response.pagination.pageSize));
        } else {
          // Estimate based on response length
          setTotalPages(response.data.length === 0 ? 1 : Math.max(1, Math.ceil(response.data.length / 8)));
        }
      } else {
        setBusinesses([]);
      }
    } catch (error) {
      console.error('Failed to fetch businesses:', error);
      setBusinesses([]);
    } finally {
      setLoading(false);
    }
  }, [filters, searchQuery]);
  // Debounced version of fetchBusinesses
  const debouncedFetchBusinesses = useCallback(debounce(fetchBusinesses, 500), [fetchBusinesses]);

  // Initial load and when filters change
  useEffect(() => {
    debouncedFetchBusinesses();
  }, [debouncedFetchBusinesses]);

  // Handle pagination
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    const newFilters = { ...filters, pageNumber: page };
    setFilters(newFilters);
    fetchBusinesses(newFilters);
  };

  // Handle search
  const handleSearch = () => {
    const newFilters = { ...filters, pageNumber: 1 };
    setCurrentPage(1);
    setFilters(newFilters);
    fetchBusinesses(newFilters);
  };

  // Handle filter changes from sidebar
  const handleFiltersChange = useCallback((newFilters: any) => {
    // Check if this is a clear filters action
    const isClearingFilters = newFilters.rating === undefined &&
      newFilters.categories === undefined &&
      newFilters.amenities === undefined &&
      newFilters.priceRange === undefined &&
      newFilters.distanceRange === undefined &&
      newFilters.searchTerm === undefined;

    const updatedFilters = isClearingFilters
      ? {
        pageNumber: 1,
        latitude: newFilters.latitude,
        longitude: newFilters.longitude,
        // Explicitly set other filters to undefined
        rating: undefined,
        categoryId: undefined,
        features: undefined,
        minPrice: undefined,
        maxPrice: undefined,
        minDistanceKm: undefined,
        maxDistanceKm: undefined,
        name: undefined
      }
      : {
        ...filters,
        pageNumber: 1, // Reset to first page when filters change
        // Only add filters that have values
        ...(newFilters.categories && newFilters.categories.length > 0 && { categoryId: newFilters.categories }),
        ...(newFilters.amenities && newFilters.amenities.length > 0 && { features: newFilters.amenities }),
        ...(newFilters.rating && newFilters.rating !== 'all' && { rating: parseInt(newFilters.rating) }),
        ...(newFilters.priceRange && newFilters.priceRange[0] !== undefined && { minPrice: newFilters.priceRange[0] }),
        ...(newFilters.priceRange && newFilters.priceRange[1] !== undefined && { maxPrice: newFilters.priceRange[1] }),
        ...(newFilters.distanceRange && newFilters.distanceRange[0] !== undefined && { minDistanceKm: newFilters.distanceRange[0] }),
        ...(newFilters.distanceRange && newFilters.distanceRange[1] !== undefined && { maxDistanceKm: newFilters.distanceRange[1] }),
        ...(newFilters.latitude && { latitude: newFilters.latitude }),
        ...(newFilters.longitude && { longitude: newFilters.longitude }),
        ...(newFilters.searchTerm && { name: newFilters.searchTerm })
      };

    setCurrentPage(1);
    setFilters(updatedFilters);
  }, [filters]);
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
      default:
        // Default order - no sorting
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

  const handleSelect = (placeId: string) => {
    console.log(placeId)
    const place = placesServiceRef.current?.getDetails({
      placeId,
      fields: ["geometry"]
    },
      (place, status) => {
        if (status === google.maps.places.PlacesServiceStatus.OK && place?.geometry?.location) {
          const lat = place.geometry.location.lat();
          const lng = place.geometry.location.lng();
        } else {
          console.error("Failed to get place details", status);
        }
      }
    );
  };

  const onLocationSelect = (event: any) => {
    console.log(event)
  }

  // ✅ Load favourites on mount
  useEffect(() => {
    const storedDetails = localStorage.getItem('UserDetails');
    if (storedDetails) {
      const parsed = JSON.parse(storedDetails);
      setUserDetails(parsed);

      GetfavouriteListByUserId().then((res) => {
        // extract businessIds
        const favIds = (res?.data || []).map((fav: any) => fav.businessId);
        setFavourites(favIds);
        setLoading(false);
      });
    } else {
      setLoading(false);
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
        // userId: userDetails.id,
        businessId: storeId,
        isFav: !currentlyFav,
      };

      await CreateFavourite(payload);

      // Optimistic update
      setFavourites((prev) =>
        currentlyFav ? prev.filter((id) => id !== storeId) : [...prev, storeId]
      );
    } catch (error) {
      console.error('Error updating favourite:', error);
    }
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
                                placeholder="What are you looking for?"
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
                                placeholder="Location"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                onFocus={(e) => setShowPredictions(true)}
                                onBlur={(e) => setTimeout(() => {
                                  setShowPredictions(false);
                                }, 300)}
                                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                              />
                              {predictions.length > 0 && showPredictions && (
                                <div
                                  className="list-group position-absolute w-100 shadow"
                                  style={{
                                    top: '100%',              // Push dropdown below the input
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
                                      className="list-group-item list-group-item-action"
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
                          disabled={loading}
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
              <ListSidebarOne onFiltersChange={handleFiltersChange} />
            </div>

            <div className="col-xl-8 col-lg-8 col-md-12 col-sm-12">
              <div className="row align-items-center justify-content-between mb-4">
                <div className="col-xl-5 col-lg-5 col-md-5 col-sm-6 col-6">
                  <div className="text-muted">
                    {/* {businesses.length} businesses found */}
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
                        Sort Listings
                      </Link>
                      <div className="dropdown-menu border shadow-sm">
                        <ul className="card rounded-0 p-0">
                          <li><span className="dropdown-item" onClick={() => handleSort('default')}>Default Order</span></li>
                          <li><span className="dropdown-item" onClick={() => handleSort('highestRated')}>Highest Rated</span></li>
                          <li><span className="dropdown-item" onClick={() => handleSort('mostReviewed')}>Most Reviewed</span></li>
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
                  <p className="mt-3">Loading businesses...</p>
                </div>
              ) : (
                <div className="row align-items-center justify-content-center g-xl-4 g-3">
                  {businesses.length === 0 ? (
                    <div className="col-12 text-center py-5">
                      <p className="text-muted">No businesses found matching your criteria.</p>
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

                                  {/* Favourite Button */}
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
                                <p className="text-muted small">{item.description?.substring(0, 100)}...</p>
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
                                      Liquor Store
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
                        {/* Prev Button */}
                        <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                          <button
                            className="page-link"
                            onClick={() => handlePageChange(currentPage - 1)}
                            disabled={currentPage === 1}
                          >
                            <FaArrowLeft />
                          </button>
                        </li>

                        {/* Page Numbers */}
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

                        {/* Next Button */}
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
      {/* {markers.length > 0 && ( */}
      <MapComponent markers={markers} onLocationSelect={onLocationSelect} />
      {/* )} */}

      <FooterTop />
      <Footer />
      <BackToTop />
    </>
  );
}