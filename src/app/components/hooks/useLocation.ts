'use client'
import { useState, useEffect } from 'react'

interface LocationData {
  lat: number | null
  lng: number | null
  city: string
  loading: boolean
  error: string | null
}

export const useLocation = () => {
  const [location, setLocation] = useState<LocationData>({
    lat: null,
    lng: null,
    city: '',
    loading: true,
    error: null
  })

  useEffect(() => {
    // Check if we have a saved location in localStorage first
    const savedLocation = localStorage.getItem('userLocation')
    if (savedLocation) {
      const parsedLocation = JSON.parse(savedLocation)
      setLocation({
        ...parsedLocation,
        loading: false,
        error: null
      })
      return
    }

    // If no saved location, try to get current location
    if (!navigator.geolocation) {
      setLocation(prev => ({
        ...prev,
        loading: false,
        error: 'Geolocation is not supported by this browser.'
      }))
      return
    }

    // Get current position
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords
        
        try {
          // Reverse geocoding to get city name
          const response = await fetch(
            `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`
          )
          const data = await response.json()
          
          const locationData = {
            lat: latitude,
            lng: longitude,
            city: data.city || data.locality || 'Unknown City',
            loading: false,
            error: null
          }
          
          // Save to localStorage
          localStorage.setItem('userLocation', JSON.stringify(locationData))
          setLocation(locationData)
        } catch (error) {
          console.error('Error getting location:', error)
          setLocation(prev => ({
            ...prev,
            loading: false,
            error: 'Failed to get location details'
          }))
        }
      },
      (error) => {
        console.error('Geolocation error:', error)
        let errorMessage = 'Failed to get location'
        
        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessage = 'Location access denied'
            break
          case error.POSITION_UNAVAILABLE:
            errorMessage = 'Location information unavailable'
            break
          case error.TIMEOUT:
            errorMessage = 'Location request timed out'
            break
        }
        
        setLocation(prev => ({
          ...prev,
          loading: false,
          error: errorMessage
        }))
      },
      {
        timeout: 10000,
        enableHighAccuracy: false
      }
    )
  }, [])

  const updateLocation = (newLocation: any) => {
    const locationData = {
      lat: newLocation.lat || null,
      lng: newLocation.lng || null,
      city: newLocation.city || newLocation.name || 'Unknown City',
      loading: false,
      error: null
    }
    
    localStorage.setItem('userLocation', JSON.stringify(locationData))
    setLocation(locationData)
  }

  return {
    lat: location.lat,
    lng: location.lng,
    city: location.city,
    loading: location.loading,
    error: location.error,
    updateLocation
  }
}