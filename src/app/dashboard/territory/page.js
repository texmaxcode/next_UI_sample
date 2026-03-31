'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';

// Dynamically import the map components to avoid SSR issues
const TerritoryMap = dynamic(() => import('@/components/TerritoryMap'), { 
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-full">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-ember-500 mx-auto mb-4"></div>
        <p className="text-gray-600 dark:text-midnight-400">Loading map...</p>
      </div>
    </div>
  ),
});

const TerritoryRegionMap = dynamic(() => import('@/components/TerritoryRegionMap'), { 
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-full">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-ember-500 mx-auto mb-4"></div>
        <p className="text-gray-600 dark:text-midnight-400">Loading map...</p>
      </div>
    </div>
  ),
});

// Predefined colors for regions
const regionColors = [
  { name: 'Blue', color: '#3b82f6', fillColor: '#3b82f680' },
  { name: 'Green', color: '#10b981', fillColor: '#10b98180' },
  { name: 'Purple', color: '#8b5cf6', fillColor: '#8b5cf680' },
  { name: 'Orange', color: '#f97316', fillColor: '#f9731680' },
  { name: 'Pink', color: '#ec4899', fillColor: '#ec489980' },
  { name: 'Cyan', color: '#06b6d4', fillColor: '#06b6d480' },
  { name: 'Yellow', color: '#eab308', fillColor: '#eab30880' },
  { name: 'Red', color: '#ef4444', fillColor: '#ef444480' },
];

const markerLabels = {
  NH: { label: 'No one home', color: '#ef4444', bgColor: '#fee2e2' },
  APP: { label: 'Appointment', color: '#10b981', bgColor: '#d1fae5' },
  GB: { label: 'Go back', color: '#f59e0b', bgColor: '#fef3c7' },
  NS: { label: 'No soliciting', color: '#000000', bgColor: '#e5e7eb' },
};

// Sample saved regions with street-level boundaries (in real app, this would come from a database)
const initialRegions = [
  {
    id: 1,
    name: 'Congress Ave District',
    coordinates: [
      // More precise street-level boundary points
      [30.2690, -97.7440],
      [30.2690, -97.7420],
      [30.2688, -97.7400],
      [30.2685, -97.7380],
      [30.2680, -97.7360],
      [30.2650, -97.7360],
      [30.2650, -97.7380],
      [30.2648, -97.7400],
      [30.2645, -97.7420],
      [30.2645, -97.7440],
      [30.2660, -97.7445],
      [30.2675, -97.7443],
    ],
    color: '#3b82f6',
    fillColor: '#3b82f680',
    assignedTo: 'Team Alpha',
    description: 'Downtown core - Congress Ave to Brazos St, 6th to 11th',
    createdAt: '2024-01-15',
  },
  {
    id: 2,
    name: 'East Riverside',
    coordinates: [
      // Street corner points for precise boundaries
      [30.2520, -97.7320],
      [30.2520, -97.7280],
      [30.2518, -97.7250],
      [30.2510, -97.7220],
      [30.2480, -97.7220],
      [30.2460, -97.7225],
      [30.2460, -97.7260],
      [30.2465, -97.7290],
      [30.2470, -97.7320],
      [30.2490, -97.7325],
    ],
    color: '#10b981',
    fillColor: '#10b98180',
    assignedTo: 'Team Beta',
    description: 'Riverside Dr to Pleasant Valley, Oltorf to Riverside',
    createdAt: '2024-01-20',
  },
  {
    id: 3,
    name: 'South Lamar Blocks',
    coordinates: [
      [30.2550, -97.7580],
      [30.2550, -97.7540],
      [30.2545, -97.7510],
      [30.2520, -97.7510],
      [30.2500, -97.7515],
      [30.2500, -97.7550],
      [30.2505, -97.7580],
      [30.2525, -97.7585],
    ],
    color: '#8b5cf6',
    fillColor: '#8b5cf680',
    assignedTo: 'Team Charlie',
    description: 'South Lamar commercial district',
    createdAt: '2024-01-25',
  },
];

export default function TerritoryPage() {
  const router = useRouter();
  const [userRole, setUserRole] = useState('admin');
  const [userLocation, setUserLocation] = useState(null);
  const [markers, setMarkers] = useState([]);
  const [pendingMarker, setPendingMarker] = useState(null);
  const [selectedLabel, setSelectedLabel] = useState(null);
  const [showLabelSelector, setShowLabelSelector] = useState(false);
  const [showMarkersList, setShowMarkersList] = useState(false);
  const [openMarkerPopupId, setOpenMarkerPopupId] = useState(null);
  const [regions, setRegions] = useState(initialRegions);
  const [selectedColor, setSelectedColor] = useState(regionColors[0]);
  const [showRegionModal, setShowRegionModal] = useState(false);
  const [pendingRegion, setPendingRegion] = useState(null);
  const [newRegionName, setNewRegionName] = useState('');
  const [newRegionAssignee, setNewRegionAssignee] = useState('');
  const [newRegionDescription, setNewRegionDescription] = useState('');
  const [showRegionsList, setShowRegionsList] = useState(false);
  const [editingRegion, setEditingRegion] = useState(null);
  const drawerRef = useRef(null);
  const markersListRef = useRef(null);
  const mapRef = useRef(null);

  // Get user role
  useEffect(() => {
    const storedRole = localStorage.getItem('userRole') || sessionStorage.getItem('userRole') || 'admin';
    setUserRole(storedRole);
  }, []);

  const isAdmin = userRole === 'admin';

  // Get user's current location
  useEffect(() => {
    if (typeof window !== 'undefined' && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation([position.coords.latitude, position.coords.longitude]);
        },
        (error) => {
          console.error('Error getting location:', error);
          setUserLocation([30.2672, -97.7431]);
        }
      );
    } else {
      setUserLocation([30.2672, -97.7431]);
    }
  }, []);

  // Close drawer when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (drawerRef.current && !drawerRef.current.contains(event.target)) {
        if (showLabelSelector) {
          setShowLabelSelector(false);
        }
      }
      if (markersListRef.current && !markersListRef.current.contains(event.target)) {
        if (showMarkersList && !event.target.closest('[data-markers-toggle]')) {
          setShowMarkersList(false);
        }
      }
    };

    if (showLabelSelector || showMarkersList) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('touchstart', handleClickOutside);
      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
        document.removeEventListener('touchstart', handleClickOutside);
      };
    }
  }, [showLabelSelector, showMarkersList]);

  const reverseGeocode = async (lat, lng) => {
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`
      );
      const data = await response.json();
      if (data && data.address) {
        const addr = data.address;
        const street = addr.road || addr.pedestrian || '';
        const houseNumber = addr.house_number || '';
        const city = addr.city || addr.town || addr.village || addr.municipality || '';
        const state = addr.state || 'TX';
        const zip = addr.postcode || '';
        
        let fullAddress = '';
        if (houseNumber && street) {
          fullAddress = `${houseNumber} ${street}`;
        } else if (street) {
          fullAddress = street;
        } else {
          fullAddress = `${lat.toFixed(6)}, ${lng.toFixed(6)}`;
        }
        
        return {
          address: fullAddress,
          city: city,
          state: state,
          zip: zip,
        };
      }
    } catch (error) {
      console.error('Reverse geocoding error:', error);
    }
    return {
      address: `${lat.toFixed(6)}, ${lng.toFixed(6)}`,
      city: 'Austin',
      state: 'TX',
      zip: '',
    };
  };

  const handleMapClick = async (latlng, label) => {
    const tempId = Date.now();
    const tempMarker = {
      id: tempId,
      position: [latlng.lat, latlng.lng],
      label: label,
      address: 'Loading...',
      addressData: null,
      timestamp: new Date(),
      isPending: true,
    };
    setPendingMarker(tempMarker);
    
    const addressData = await reverseGeocode(latlng.lat, latlng.lng);
    const fullAddress = addressData.address + (addressData.city ? `, ${addressData.city}, ${addressData.state}` : '');
    
    const newMarker = {
      id: tempId,
      position: [latlng.lat, latlng.lng],
      label: label,
      address: fullAddress,
      addressData: addressData,
      timestamp: new Date(),
    };
    
    setPendingMarker(null);
    setMarkers([...markers, newMarker]);
  };

  const handleMapClickWithSelector = () => {
    setShowLabelSelector(true);
  };

  const handleScheduleAppointment = (marker) => {
    const addressData = marker.addressData || {
      address: marker.address,
      city: 'Austin',
      state: 'TX',
      zip: '',
    };
    
    sessionStorage.setItem('territoryAddressData', JSON.stringify(addressData));
    router.push('/dashboard/estimates/new');
  };

  const handleDeleteMarker = (markerId) => {
    setMarkers(markers.filter(m => m.id !== markerId));
  };

  const handleMarkerDragEnd = async (markerId, newPosition) => {
    const addressData = await reverseGeocode(newPosition[0], newPosition[1]);
    const fullAddress = addressData.address + (addressData.city ? `, ${addressData.city}, ${addressData.state}` : '');
    
    setMarkers(markers.map(m => 
      m.id === markerId 
        ? { ...m, position: newPosition, address: fullAddress, addressData: addressData }
        : m
    ));
  };

  const handleChangeMarkerType = (markerId, newType) => {
    setMarkers(markers.map(m => 
      m.id === markerId 
        ? { ...m, label: newType }
        : m
    ));
  };

  const handleZoomToLocation = () => {
    if (mapRef.current && userLocation) {
      mapRef.current.setView(userLocation, 18, { animate: true, duration: 0.5 });
    }
  };

  const handleZoomToMarker = (position, markerId = null) => {
    if (mapRef.current) {
      mapRef.current.setView(position, 19, { animate: true, duration: 0.5 });
      
      if (markerId) {
        setTimeout(() => {
          setOpenMarkerPopupId(markerId);
          setTimeout(() => setOpenMarkerPopupId(null), 100);
        }, 600);
      }
    }
  };

  // Region management functions (Admin only)
  const handleRegionCreated = (coordinates) => {
    setPendingRegion({
      coordinates,
      color: selectedColor.color,
      fillColor: selectedColor.fillColor,
    });
    setShowRegionModal(true);
  };

  const handleSaveRegion = () => {
    if (pendingRegion && newRegionName) {
      const newRegion = {
        id: Date.now(),
        name: newRegionName,
        coordinates: pendingRegion.coordinates,
        color: pendingRegion.color,
        fillColor: pendingRegion.fillColor,
        assignedTo: newRegionAssignee || null,
        description: newRegionDescription || null,
        createdAt: new Date().toISOString(),
      };
      setRegions([...regions, newRegion]);
      setShowRegionModal(false);
      setPendingRegion(null);
      setNewRegionName('');
      setNewRegionAssignee('');
      setNewRegionDescription('');
    }
  };

  const handleDeleteRegion = (regionId) => {
    setRegions(regions.filter(r => r.id !== regionId));
  };

  const handleEditRegion = (region) => {
    setEditingRegion(region);
    setNewRegionName(region.name);
    setNewRegionAssignee(region.assignedTo || '');
    setNewRegionDescription(region.description || '');
    setShowRegionModal(true);
  };

  const handleUpdateRegionCoordinates = (regionId, newCoordinates) => {
    setRegions(regions.map(r => 
      r.id === regionId
        ? { ...r, coordinates: newCoordinates }
        : r
    ));
  };

  const handleUpdateRegion = () => {
    if (editingRegion && newRegionName) {
      setRegions(regions.map(r => 
        r.id === editingRegion.id
          ? {
              ...r,
              name: newRegionName,
              assignedTo: newRegionAssignee || null,
              description: newRegionDescription || null,
            }
          : r
      ));
      setShowRegionModal(false);
      setEditingRegion(null);
      setNewRegionName('');
      setNewRegionAssignee('');
      setNewRegionDescription('');
    }
  };

  const handleZoomToRegion = (region) => {
    if (mapRef.current && region.coordinates.length > 0) {
      const bounds = region.coordinates.reduce(
        (acc, coord) => {
          return {
            minLat: Math.min(acc.minLat, coord[0]),
            maxLat: Math.max(acc.maxLat, coord[0]),
            minLng: Math.min(acc.minLng, coord[1]),
            maxLng: Math.max(acc.maxLng, coord[1]),
          };
        },
        { minLat: 90, maxLat: -90, minLng: 180, maxLng: -180 }
      );
      
      mapRef.current.fitBounds([
        [bounds.minLat, bounds.minLng],
        [bounds.maxLat, bounds.maxLng],
      ], { padding: [50, 50], animate: true, duration: 0.5 });
    }
  };

  if (!userLocation) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-ember-500 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-midnight-400">Loading map...</p>
        </div>
      </div>
    );
  }

  // Admin View - Region Management
  if (isAdmin) {
    return (
      <div 
        className="relative w-full overflow-hidden"
        style={{
          margin: '-24px',
          width: 'calc(100% + 48px)',
          height: 'calc(100vh - 80px)',
          minHeight: 'calc(100vh - 80px)',
          maxHeight: 'calc(100vh - 80px)',
        }}
      >
        {/* Full screen map container */}
        <div className="absolute inset-0" style={{ zIndex: 1 }}>
          {userLocation && (
            <TerritoryRegionMap
              mapRef={mapRef}
              center={userLocation}
              regions={regions}
              isAdmin={true}
              selectedColor={selectedColor}
              onSelectColor={setSelectedColor}
              onRegionCreated={handleRegionCreated}
              onRegionDeleted={handleDeleteRegion}
              onRegionEdit={handleEditRegion}
              onRegionCoordinatesUpdate={handleUpdateRegionCoordinates}
              onZoomToLocation={handleZoomToLocation}
              onToggleRegionsList={() => setShowRegionsList(!showRegionsList)}
              regionsCount={regions.length}
            />
          )}
        </div>

        {/* Overlay UI Elements - Only Regions List Panel */}
        <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 20 }}>
          {/* Regions List Panel */}
          {showRegionsList && (
            <>
              <div 
                className="absolute inset-0 bg-black/10 dark:bg-black/40 backdrop-blur-sm pointer-events-auto"
                onClick={() => setShowRegionsList(false)}
              />
              <div 
                className="absolute top-16 sm:top-20 right-2 sm:right-3 left-2 sm:left-auto w-auto sm:w-96 pointer-events-auto max-h-[calc(100vh-6rem)] sm:max-h-[calc(100vh-10rem)] overflow-hidden flex flex-col"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="backdrop-blur-xl rounded-xl sm:rounded-2xl flex flex-col max-h-full overflow-hidden bg-white/90 dark:bg-midnight-900/95 border border-gray-200 dark:border-white/10 shadow-lg">
                  <div className="flex items-center justify-between p-3 sm:p-4 border-b border-gray-200 dark:border-midnight-700 flex-shrink-0">
                    <h2 className="font-display font-semibold text-base sm:text-lg text-gray-900 dark:text-white">Saved Regions</h2>
                    <button
                      onClick={() => setShowRegionsList(false)}
                      className="text-gray-500 hover:text-gray-700 dark:text-white/80 dark:hover:text-white p-1"
                    >
                      <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                  <div className="overflow-y-auto flex-1 p-2 sm:p-4 space-y-2 sm:space-y-3">
                    {regions.length === 0 ? (
                      <p className="text-center text-gray-500 dark:text-midnight-400 py-6 sm:py-8 text-sm">
                        No regions created yet. Use the drawing tools to select areas.
                      </p>
                    ) : (
                      regions.map((region) => (
                        <div
                          key={region.id}
                          className="p-2.5 sm:p-4 rounded-lg sm:rounded-xl border border-gray-200 dark:border-midnight-700 hover:bg-gray-50 dark:hover:bg-midnight-800 transition-colors"
                        >
                          <div className="flex items-start gap-2 sm:gap-3">
                            <div 
                              className="w-3 h-3 sm:w-4 sm:h-4 rounded-full border-2 border-white shadow flex-shrink-0 mt-0.5 sm:mt-1"
                              style={{ backgroundColor: region.color }}
                            />
                            <div className="flex-1 min-w-0">
                              <h3 className="font-semibold text-sm sm:text-base text-gray-900 dark:text-white truncate">{region.name}</h3>
                              {region.assignedTo && (
                                <p className="text-xs sm:text-sm text-gray-600 dark:text-midnight-400">
                                  Assigned to: {region.assignedTo}
                                </p>
                              )}
                              {region.description && (
                                <p className="text-xs text-gray-500 dark:text-midnight-500 mt-0.5 sm:mt-1 line-clamp-2">
                                  {region.description}
                                </p>
                              )}
                            </div>
                          </div>
                          <div className="flex gap-1.5 sm:gap-2 mt-2 sm:mt-3">
                            <button
                              onClick={() => handleZoomToRegion(region)}
                              className="flex-1 px-2 py-1 sm:px-3 sm:py-1.5 text-xs font-medium rounded-md sm:rounded-lg bg-gray-100 dark:bg-midnight-800 text-gray-700 dark:text-midnight-300 hover:bg-gray-200 dark:hover:bg-midnight-700 transition-colors"
                            >
                              View
                            </button>
                            <button
                              onClick={() => handleEditRegion(region)}
                              className="flex-1 px-2 py-1 sm:px-3 sm:py-1.5 text-xs font-medium rounded-md sm:rounded-lg bg-ember-500/10 text-ember-500 hover:bg-ember-500/20 transition-colors"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDeleteRegion(region.id)}
                              className="flex-1 px-2 py-1 sm:px-3 sm:py-1.5 text-xs font-medium rounded-md sm:rounded-lg bg-red-500/10 text-red-500 hover:bg-red-500/20 transition-colors"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </>
          )}

          </div>

        {/* Region Creation/Edit Modal */}
        {showRegionModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4" style={{ zIndex: 1000 }}>
            <div className="bg-white dark:bg-midnight-900 rounded-xl sm:rounded-2xl shadow-2xl max-w-md w-full p-4 sm:p-6 border border-gray-200 dark:border-midnight-700">
              <h2 className="font-display font-bold text-lg sm:text-xl text-gray-900 dark:text-white mb-3 sm:mb-4">
                {editingRegion ? 'Edit Region' : 'Save New Region'}
              </h2>
              
              <div className="space-y-3 sm:space-y-4">
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-midnight-300 mb-1">
                    Region Name *
                  </label>
                  <input
                    type="text"
                    value={newRegionName}
                    onChange={(e) => setNewRegionName(e.target.value)}
                    className="w-full px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg sm:rounded-xl bg-gray-50 dark:bg-midnight-800 border border-gray-200 dark:border-midnight-700 text-sm sm:text-base text-gray-900 dark:text-white focus:outline-none focus:border-ember-500 focus:ring-2 focus:ring-ember-500/20"
                    placeholder="e.g., Downtown District"
                  />
                </div>
                
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-midnight-300 mb-1">
                    Assign To (Optional)
                  </label>
                  <input
                    type="text"
                    value={newRegionAssignee}
                    onChange={(e) => setNewRegionAssignee(e.target.value)}
                    className="w-full px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg sm:rounded-xl bg-gray-50 dark:bg-midnight-800 border border-gray-200 dark:border-midnight-700 text-sm sm:text-base text-gray-900 dark:text-white focus:outline-none focus:border-ember-500 focus:ring-2 focus:ring-ember-500/20"
                    placeholder="e.g., Team Alpha"
                  />
                </div>
                
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-midnight-300 mb-1">
                    Description (Optional)
                  </label>
                  <textarea
                    value={newRegionDescription}
                    onChange={(e) => setNewRegionDescription(e.target.value)}
                    rows={3}
                    className="w-full px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg sm:rounded-xl bg-gray-50 dark:bg-midnight-800 border border-gray-200 dark:border-midnight-700 text-sm sm:text-base text-gray-900 dark:text-white focus:outline-none focus:border-ember-500 focus:ring-2 focus:ring-ember-500/20 resize-none"
                    placeholder="Add notes about this region..."
                  />
                </div>
              </div>
              
              <div className="flex gap-2 sm:gap-3 mt-4 sm:mt-6">
                <button
                  onClick={() => {
                    setShowRegionModal(false);
                    setPendingRegion(null);
                    setEditingRegion(null);
                    setNewRegionName('');
                    setNewRegionAssignee('');
                    setNewRegionDescription('');
                  }}
                  className="flex-1 px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg sm:rounded-xl border border-gray-300 dark:border-midnight-600 text-sm sm:text-base text-gray-700 dark:text-midnight-300 hover:bg-gray-50 dark:hover:bg-midnight-800 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={editingRegion ? handleUpdateRegion : handleSaveRegion}
                  disabled={!newRegionName}
                  className="flex-1 px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg sm:rounded-xl btn-primary disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base"
                >
                  {editingRegion ? 'Update Region' : 'Save Region'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // CDR View - Pin Marking with Visible Regions
  return (
    <div 
      className="relative w-full overflow-hidden"
      style={{
        margin: '-24px',
        width: 'calc(100% + 48px)',
        height: 'calc(100vh - 80px)',
        minHeight: 'calc(100vh - 80px)',
        maxHeight: 'calc(100vh - 80px)',
      }}
    >
      {/* Full screen map container */}
      <div 
        className={`absolute inset-0 ${selectedLabel ? 'cursor-crosshair' : ''}`}
        style={{ zIndex: 1 }}
      >
        {userLocation && (
          <TerritoryMap
            mapRef={mapRef}
            userLocation={userLocation}
            markers={markers}
            pendingMarker={pendingMarker}
            selectedLabel={selectedLabel}
            markerLabels={markerLabels}
            onMapClick={handleMapClick}
            onMapClickWithSelector={handleMapClickWithSelector}
            onScheduleAppointment={handleScheduleAppointment}
            onDeleteMarker={handleDeleteMarker}
            onMarkerDragEnd={handleMarkerDragEnd}
            onChangeMarkerType={handleChangeMarkerType}
            onZoomToLocation={handleZoomToLocation}
            onZoomToMarker={handleZoomToMarker}
            openMarkerPopupId={openMarkerPopupId}
            markersCount={markers.length}
            onToggleMarkersList={() => setShowMarkersList(!showMarkersList)}
            showMarkersList={showMarkersList}
            regions={regions}
          />
        )}
      </div>

      {/* Overlay UI Elements */}
      <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 20 }}>
        {/* Top Right - Markers List Toggle (Mobile only, desktop grouped with map controls) */}
        {markers.length > 0 && (
          <div className="absolute top-2 right-2 sm:hidden pointer-events-auto">
            <button
              data-markers-toggle
              onClick={() => setShowMarkersList(!showMarkersList)}
              className="backdrop-blur-xl p-2 inline-flex items-center gap-2 rounded-lg shadow-lg bg-white/80 dark:bg-midnight-900/95 border border-gray-200 dark:border-white/10 hover:bg-white/90 dark:hover:bg-midnight-800/90 transition-colors touch-manipulation"
              title={showMarkersList ? 'Hide markers list' : 'Show markers list'}
            >
              <svg className="w-4 h-4 text-gray-900 dark:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
              </svg>
              <span className="text-xs font-medium text-gray-900 dark:text-white">
                {markers.length}
              </span>
            </button>
          </div>
        )}

        {/* Markers List Panel */}
        {showMarkersList && markers.length > 0 && (
          <>
            <div 
              className="absolute inset-0 bg-black/10 dark:bg-black/40 backdrop-blur-sm pointer-events-auto"
              onClick={() => setShowMarkersList(false)}
              style={{ zIndex: 20 }}
            />
            <div 
              ref={markersListRef}
              className="absolute top-14 sm:top-20 left-2 right-2 sm:left-auto sm:right-16 sm:w-96 pointer-events-auto max-h-[calc(100vh-6rem)] sm:max-h-[calc(100vh-8rem)] overflow-hidden flex flex-col"
              style={{ zIndex: 21 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="backdrop-blur-xl rounded-xl sm:rounded-2xl flex flex-col max-h-full overflow-hidden bg-white/80 dark:bg-midnight-900/95 border border-gray-200 dark:border-white/10 shadow-lg">
                <div className="flex items-center justify-between p-2.5 sm:p-4 border-b border-gray-200 dark:border-midnight-700 flex-shrink-0">
                  <h2 className="font-display font-semibold text-sm sm:text-lg text-gray-900 dark:text-white">Markers</h2>
                  <button
                    onClick={() => setShowMarkersList(false)}
                    className="text-gray-500 hover:text-gray-700 dark:text-white/80 dark:hover:text-white p-1 touch-manipulation"
                  >
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 text-current" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                <div className="overflow-y-auto flex-1 p-1.5 sm:p-4 space-y-1.5 sm:space-y-2">
                  {markers.map((marker) => {
                    const labelInfo = markerLabels[marker.label];
                    return (
                      <div
                        key={marker.id}
                        className="flex items-center justify-between p-1.5 sm:p-3 rounded-md sm:rounded-lg border border-gray-200 dark:border-midnight-700 hover:bg-gray-50 dark:hover:bg-midnight-800 cursor-pointer transition-colors touch-manipulation"
                        onClick={(e) => {
                          e.stopPropagation();
                          setShowMarkersList(false);
                          handleZoomToMarker(marker.position, marker.id);
                        }}
                        title="Click to zoom to this location and show details"
                      >
                        <div className="flex items-center gap-1.5 sm:gap-2 flex-1 min-w-0">
                          <span
                            className={`px-1.5 py-0.5 sm:px-2 sm:py-1 rounded font-bold text-xs flex-shrink-0 ${
                              marker.label === 'NH'
                                ? 'bg-red-500/10 dark:bg-red-500/20 text-red-600 dark:text-red-400 border border-red-500/20 dark:border-transparent'
                                : marker.label === 'APP'
                                ? 'bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 dark:border-transparent'
                                : marker.label === 'GB'
                                ? 'bg-amber-500/10 dark:bg-amber-500/20 text-amber-600 dark:text-amber-400 border border-amber-500/20 dark:border-transparent'
                                : 'bg-gray-500/10 dark:bg-gray-500/20 text-gray-700 dark:text-gray-300 border border-gray-500/20 dark:border-transparent'
                            }`}
                          >
                            {marker.label}
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="text-xs sm:text-sm text-gray-900 dark:text-white truncate">
                              {marker.address}
                            </div>
                          </div>
                        </div>
                        <div 
                          className="flex items-center gap-0.5 sm:gap-1 flex-shrink-0"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {marker.label === 'APP' && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleScheduleAppointment(marker);
                              }}
                              className="btn-primary text-xs px-1.5 py-0.5 sm:px-2 sm:py-1 touch-manipulation"
                            >
                              Schedule
                            </button>
                          )}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDeleteMarker(marker.id);
                            }}
                            className="text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 p-0.5 sm:p-1 touch-manipulation"
                          >
                            <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </>
        )}

        {/* Bottom Center - Pin Type Selection */}
        <div 
          ref={drawerRef}
          className="absolute bottom-0 left-0 right-0 pointer-events-auto flex justify-center"
          style={{ zIndex: 20, paddingBottom: 'calc(env(safe-area-inset-bottom, 12px) + 80px)' }}
        >
          {/* Selection Status Button */}
          <div className="relative">
            <button
              onClick={() => setShowLabelSelector(!showLabelSelector)}
              className="backdrop-blur-xl px-3 py-2 sm:px-6 sm:py-4 inline-flex items-center gap-2 sm:gap-3 shadow-lg bg-white/80 dark:bg-midnight-900/95 border border-gray-200 dark:border-white/10 hover:bg-white/90 dark:hover:bg-midnight-800/90 transition-all touch-manipulation"
              style={{
                borderRadius: '0.75rem',
              }}
            >
              {selectedLabel ? (
                <>
                  <div
                    className="w-7 h-7 sm:w-10 sm:h-10 rounded-full flex items-center justify-center font-bold text-white text-xs sm:text-sm flex-shrink-0"
                    style={{
                      backgroundColor: markerLabels[selectedLabel].color,
                      boxShadow: `0 3px 10px rgba(0,0,0,0.4), 0 0 0 2px ${markerLabels[selectedLabel].color}88`,
                    }}
                  >
                    {selectedLabel}
                  </div>
                  <div className="text-left">
                    <div className="text-xs sm:text-base font-semibold text-gray-900 dark:text-white">
                      {markerLabels[selectedLabel].label}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-white/80 hidden sm:block">
                      Tap map to place
                    </div>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedLabel(null);
                    }}
                    className="text-gray-500 hover:text-gray-700 dark:text-white/80 dark:hover:text-white p-0.5 sm:p-1 flex-shrink-0 touch-manipulation"
                    title="Clear selection"
                  >
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 text-gray-900 dark:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </>
              ) : (
                <>
                  <svg className="w-4 h-4 sm:w-6 sm:h-6 text-gray-900 dark:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span className="text-xs sm:text-base font-medium text-gray-900 dark:text-white">
                    Select Pin Type
                  </span>
                </>
              )}
            </button>

            {/* Small Selection Menu */}
            {showLabelSelector && (
              <>
                <div 
                  className="absolute inset-0 bg-black/20 dark:bg-black/50 backdrop-blur-sm -z-10"
                  style={{ margin: '-100vh -100vw', padding: '100vh 100vw' }}
                  onClick={() => setShowLabelSelector(false)}
                />
                <div 
                  className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 backdrop-blur-xl rounded-lg sm:rounded-xl p-2 sm:p-4 shadow-xl bg-white/80 dark:bg-midnight-900/95 border border-gray-200 dark:border-white/10"
                  style={{ minWidth: '280px', maxWidth: '90vw' }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="flex items-center justify-center gap-2 sm:gap-4">
                    {Object.entries(markerLabels).map(([key, { color, label }]) => (
                      <button
                        key={key}
                        onClick={() => {
                          setSelectedLabel(key);
                          setShowLabelSelector(false);
                        }}
                        className="transition-all hover:scale-110 active:scale-95 touch-manipulation"
                        title={label}
                      >
                        <div
                          className="w-9 h-9 sm:w-12 sm:h-12 rounded-full flex items-center justify-center font-bold text-white text-xs sm:text-base"
                          style={{
                            backgroundColor: color,
                            border: selectedLabel === key ? '3px solid white' : '2px solid white',
                            boxShadow: selectedLabel === key 
                              ? `0 3px 10px rgba(0,0,0,0.4), 0 0 0 2px ${color}88` 
                              : '0 2px 6px rgba(0,0,0,0.3)',
                            textShadow: '0 1px 2px rgba(0,0,0,0.5)',
                          }}
                        >
                          {key}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
