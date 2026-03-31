'use client';

import { useEffect, useRef, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents, useMap, Polygon } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default marker icons in Next.js - run once on client side
if (typeof window !== 'undefined') {
  delete L.Icon.Default.prototype._getIconUrl;
  L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  });
}

// Create custom colored marker icons
function createCustomIcon(color, label) {
  const size = 32;
  const iconSize = [size, size];
  const iconAnchor = [size / 2, size / 2];
  const popupAnchor = [0, -size / 2];

  // Create HTML for custom circular marker
  const html = `
    <div style="
      width: ${size}px;
      height: ${size}px;
      background-color: ${color};
      border-radius: 50%;
      border: 3px solid white;
      box-shadow: 0 3px 10px rgba(0,0,0,0.4), 0 0 0 2px ${color}88;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: bold;
      font-size: 13px;
      color: white;
      text-shadow: 0 1px 3px rgba(0,0,0,0.5);
      font-family: Arial, sans-serif;
    ">${label}</div>
  `;

  const icon = L.divIcon({
    className: 'custom-colored-marker',
    html: html,
    iconSize: iconSize,
    iconAnchor: iconAnchor,
    popupAnchor: popupAnchor,
  });
  
  return icon;
}

// Create pending marker icon (animated)
function createPendingIcon() {
  const size = 48;
  const iconSize = [size, size];
  const iconAnchor = [size / 2, size / 2];
  const popupAnchor = [0, -size / 2];

  const html = `
    <div class="pending-marker" style="
      width: ${size}px;
      height: ${size}px;
      background-color: #6366f1;
      border-radius: 50%;
      border: 4px solid white;
      box-shadow: 0 3px 10px rgba(0,0,0,0.4);
      display: flex;
      align-items: center;
      justify-content: center;
    ">
      <div class="spinning-loader" style="
        width: ${size * 0.5}px;
        height: ${size * 0.5}px;
        border: 3px solid rgba(255,255,255,0.3);
        border-top-color: white;
        border-radius: 50%;
      "></div>
    </div>
  `;

  return L.divIcon({
    className: 'pending-marker-icon',
    html: html,
    iconSize: iconSize,
    iconAnchor: iconAnchor,
    popupAnchor: popupAnchor,
  });
}

// Component to handle map clicks with proper closure handling
function MapClickHandler({ selectedLabel, onMapClick, onMapClickWithSelector }) {
  const selectedLabelRef = useRef(selectedLabel);
  const map = useMap();
  const popupOpenRef = useRef(false);
  
  // Keep ref updated
  useEffect(() => {
    selectedLabelRef.current = selectedLabel;
  }, [selectedLabel]);

  // Track popup open/close events using ref for immediate access
  useEffect(() => {
    const handlePopupOpen = () => {
      popupOpenRef.current = true;
    };
    const handlePopupClose = () => {
      popupOpenRef.current = false;
    };

    map.on('popupopen', handlePopupOpen);
    map.on('popupclose', handlePopupClose);

    return () => {
      map.off('popupopen', handlePopupOpen);
      map.off('popupclose', handlePopupClose);
    };
  }, [map]);

  useMapEvents({
    click(e) {
      // Check if the click target is a popup element
      const target = e.originalEvent.target;
      const isPopupClick = target && (
        target.closest('.leaflet-popup') !== null ||
        target.closest('.leaflet-popup-content-wrapper') !== null ||
        target.closest('.leaflet-popup-content') !== null
      );
      
      // If clicking on popup content, don't process map click
      if (isPopupClick) {
        return;
      }
      
      // Check if a popup element exists in the DOM (more reliable than state)
      const popupElement = map.getContainer().querySelector('.leaflet-popup:not(.leaflet-popup-closed)');
      const hasOpenPopup = popupElement !== null;
      
      // If popup is open and we're clicking outside, let Leaflet close it
      // Don't create a new pin on this click
      if (hasOpenPopup) {
        return;
      }
      
      // Normal click handling when no popup is open
      if (selectedLabelRef.current) {
        onMapClick(e.latlng, selectedLabelRef.current);
      } else {
        onMapClickWithSelector(e);
      }
    },
  });
  
  return null;
}

// Component to expose map instance
function MapController({ mapRef, userLocation }) {
  const map = useMap();
  
  useEffect(() => {
    if (mapRef) {
      mapRef.current = map;
    }
  }, [map, mapRef]);

  return null;
}


// Component to open marker popup programmatically
function MarkerPopupOpener({ markerId, markerRefs }) {
  const map = useMap();
  
  useEffect(() => {
    if (markerId && markerRefs[markerId]) {
      // Open the popup for this marker
      const marker = markerRefs[markerId];
      if (marker && marker.openPopup) {
        marker.openPopup();
      }
    } else {
      // Fallback: search for marker in map layers
      map.eachLayer((layer) => {
        if (layer instanceof L.Marker && layer.options && layer.options.markerId === markerId) {
          if (layer.openPopup) {
            layer.openPopup();
          }
        }
      });
    }
  }, [map, markerId, markerRefs]);
  
  return null;
}

// Component for marker
function CustomMarker({ marker, labelInfo, markerLabels, onDeleteMarker, onChangeMarkerType, onScheduleAppointment, onZoomToMarker, onMarkerDragEnd, markerRefsRef, openMarkerPopupId }) {
  const markerRef = useRef(null);
  const map = useMap();

  return (
    <Marker
      key={marker.id}
      position={marker.position}
      icon={createCustomIcon(labelInfo.color, marker.label)}
      draggable={true}
      eventHandlers={{
        click: (e) => e.originalEvent.stopPropagation(),
        dragend: (e) => {
          const newPosition = [e.target.getLatLng().lat, e.target.getLatLng().lng];
          if (onMarkerDragEnd) {
            onMarkerDragEnd(marker.id, newPosition);
          }
        },
        add: (e) => {
          markerRef.current = e.target;
          e.target.options.markerId = marker.id;
          markerRefsRef.current[marker.id] = e.target;
        },
        remove: () => {
          delete markerRefsRef.current[marker.id];
          markerRef.current = null;
        }
      }}
    >
      <Popup closeButton={false}>
        <MarkerPopupContent
          marker={marker}
          labelInfo={labelInfo}
          markerLabels={markerLabels}
          onDeleteMarker={onDeleteMarker}
          onChangeMarkerType={onChangeMarkerType}
          onScheduleAppointment={onScheduleAppointment}
          onZoomToMarker={onZoomToMarker}
        />
      </Popup>
    </Marker>
  );
}

// Component for marker popup content with type change functionality
function MarkerPopupContent({ marker, labelInfo, markerLabels, onDeleteMarker, onChangeMarkerType, onScheduleAppointment, onZoomToMarker }) {
  const [showTypeSelector, setShowTypeSelector] = useState(false);

  return (
    <div 
      className="min-w-[200px] relative"
      onClick={(e) => e.stopPropagation()}
      onMouseDown={(e) => e.stopPropagation()}
    >
      <div className="flex items-center justify-between mb-2">
        <span
          className="px-2 py-1 rounded text-sm font-bold"
          style={{
            color: labelInfo.color,
            backgroundColor: labelInfo.bgColor,
          }}
        >
          {marker.label}
        </span>
        <div className="flex items-center gap-1">
          {/* Change type button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowTypeSelector(!showTypeSelector);
            }}
            onMouseDown={(e) => e.stopPropagation()}
            className="text-ember-500 hover:text-ember-700 dark:text-ember-400 dark:hover:text-ember-300 p-1"
            title="Change pin type"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
            </svg>
          </button>
          {/* Delete button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDeleteMarker(marker.id);
            }}
            onMouseDown={(e) => e.stopPropagation()}
            className="text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 p-1"
            title="Delete marker"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Type selector popup */}
      {showTypeSelector && (
        <div className="absolute top-full left-0 right-0 mt-2 backdrop-blur-xl rounded-lg p-3 shadow-xl z-50 bg-white/80 dark:bg-midnight-900/95 border border-gray-200 dark:border-white/10">
          <div className="flex items-center justify-center gap-3">
            {Object.entries(markerLabels).map(([key, { color, label }]) => (
              <button
                key={key}
                onClick={(e) => {
                  e.stopPropagation();
                  if (onChangeMarkerType) {
                    onChangeMarkerType(marker.id, key);
                  }
                  setShowTypeSelector(false);
                }}
                onMouseDown={(e) => e.stopPropagation()}
                className="transition-all hover:scale-110 active:scale-95"
                title={label}
              >
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-white text-xs"
                  style={{
                    backgroundColor: color,
                    border: marker.label === key ? '2px solid white' : '1.5px solid white',
                    boxShadow: marker.label === key 
                      ? `0 2px 8px rgba(0,0,0,0.4), 0 0 0 2px ${color}88` 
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
      )}

      <div 
        className="text-sm text-gray-600 dark:text-white mb-2 cursor-pointer hover:text-ember-500 dark:hover:text-ember-400 transition-colors"
        onClick={(e) => {
          e.stopPropagation();
          if (onZoomToMarker) {
            onZoomToMarker(marker.position);
          }
        }}
        onMouseDown={(e) => e.stopPropagation()}
        title="Click to zoom to this location"
      >
        {marker.address}
      </div>
      <div className="text-xs text-gray-500 dark:text-white mb-3">
        {new Date(marker.timestamp).toLocaleString()}
      </div>
      {marker.label === 'APP' && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onScheduleAppointment(marker);
          }}
          onMouseDown={(e) => e.stopPropagation()}
          className="w-full btn-primary text-sm py-1.5"
        >
          Schedule Appointment
        </button>
      )}
    </div>
  );
}

// Component for displaying a region polygon (read-only for CDRs)
// Non-interactive - clicks pass through to allow pin dropping
function RegionPolygonDisplay({ region }) {
  return (
    <Polygon
      positions={region.coordinates}
      pathOptions={{
        color: region.color,
        fillColor: region.fillColor,
        fillOpacity: 0.2,
        weight: 3,
        interactive: false, // Clicks pass through to map
      }}
    />
  );
}

export default function TerritoryMap({
  mapRef,
  userLocation,
  markers,
  pendingMarker,
  selectedLabel,
  markerLabels,
  onMapClick,
  onMapClickWithSelector,
  onScheduleAppointment,
  onDeleteMarker,
  onMarkerDragEnd,
  onChangeMarkerType,
  onZoomToLocation,
  onZoomToMarker,
  openMarkerPopupId,
  markersCount,
  onToggleMarkersList,
  showMarkersList,
  regions = [],
}) {
  const [mapStyle, setMapStyle] = useState('satellite'); // Default to satellite
  const markerRefsRef = useRef({});

  return (
    <div style={{ position: 'relative', height: '100%', width: '100%' }}>
      <MapContainer
        center={userLocation}
        zoom={18}
        style={{ height: '100%', width: '100%' }}
        zoomControl={true}
        zoomControlOptions={{
          position: 'topright'
        }}
      >
        {/* Base map layer - switch between standard and satellite */}
        {mapStyle === 'standard' ? (
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
        ) : (
          <TileLayer
            attribution='&copy; <a href="https://www.esri.com/">Esri</a> &copy; <a href="https://www.mapbox.com/">Mapbox</a>'
            url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
          />
        )}
      
        {/* Map controller to expose map instance */}
        <MapController
          mapRef={mapRef}
          userLocation={userLocation}
        />
        
        {/* Component to handle opening marker popups */}
        {openMarkerPopupId && (
          <MarkerPopupOpener 
            markerId={openMarkerPopupId} 
            markerRefs={markerRefsRef.current}
          />
        )}
      
        {/* Map click handler */}
        <MapClickHandler
          selectedLabel={selectedLabel}
          onMapClick={onMapClick}
          onMapClickWithSelector={onMapClickWithSelector}
        />
      
        {/* User location marker */}
        <Marker 
          position={userLocation}
          eventHandlers={{ click: (e) => e.originalEvent.stopPropagation() }}
        >
          <Popup closeButton={false}>
            <div className="text-center">
              <div className="font-semibold mb-1 text-gray-900 dark:text-white">Your Location</div>
              <div className="text-sm text-gray-600 dark:text-midnight-400">
                {userLocation[0].toFixed(6)}, {userLocation[1].toFixed(6)}
              </div>
              {onZoomToLocation && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onZoomToLocation();
                  }}
                  onMouseDown={(e) => e.stopPropagation()}
                  className="mt-2 btn-primary text-xs px-3 py-1"
                >
                  Zoom Here
                </button>
              )}
            </div>
          </Popup>
        </Marker>

        {/* Pending marker (visual feedback while placing) */}
        {pendingMarker && (
          <Marker 
            position={pendingMarker.position} 
            icon={createPendingIcon()}
            eventHandlers={{ click: (e) => e.originalEvent.stopPropagation() }}
          />
        )}

        {/* Render territory regions (visible to CDRs) */}
        {regions.map((region) => (
          <RegionPolygonDisplay key={region.id} region={region} />
        ))}

        {/* Custom markers */}
        {markers.map((marker) => {
          const labelInfo = markerLabels[marker.label];
          return (
            <CustomMarker
              key={marker.id}
              marker={marker}
              labelInfo={labelInfo}
              markerLabels={markerLabels}
              onDeleteMarker={onDeleteMarker}
              onChangeMarkerType={onChangeMarkerType}
              onScheduleAppointment={onScheduleAppointment}
              onZoomToMarker={onZoomToMarker}
              onMarkerDragEnd={onMarkerDragEnd}
              markerRefsRef={markerRefsRef}
              openMarkerPopupId={openMarkerPopupId}
            />
          );
        })}
      </MapContainer>
      
      {/* Custom controls container - positioned on the right side on desktop, left on mobile */}
      {/* On desktop, grouped with markers button */}
      <div className="absolute top-2.5 left-2.5 sm:left-auto sm:right-12 pointer-events-auto" style={{ zIndex: 1000 }}>
        <div className="flex flex-col sm:flex-row gap-2 items-start">
          {/* Map style toggle button */}
          <button
            onClick={() => setMapStyle(mapStyle === 'standard' ? 'satellite' : 'standard')}
            className="backdrop-blur-xl px-3 py-2 rounded-lg shadow-lg bg-white/80 dark:bg-midnight-900/95 border border-gray-200 dark:border-white/10 hover:bg-white/90 dark:hover:bg-midnight-800/90 transition-colors text-sm font-medium text-gray-900 dark:text-white whitespace-nowrap"
          >
            {mapStyle === 'standard' ? '🛰️ Satellite' : '🗺️ Standard'}
          </button>

          {/* Zoom to location button */}
          {onZoomToLocation && (
            <button
              onClick={onZoomToLocation}
              className="backdrop-blur-xl p-2 rounded-lg shadow-lg bg-white/80 dark:bg-midnight-900/95 border border-gray-200 dark:border-white/10 hover:bg-white/90 dark:hover:bg-midnight-800/90 transition-colors"
              title="Zoom to your location"
            >
              <svg className="w-5 h-5 text-gray-900 dark:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </button>
          )}

          {/* Markers List Toggle - Desktop only, grouped with map controls */}
          {markersCount > 0 && onToggleMarkersList && (
            <button
              onClick={onToggleMarkersList}
              className="hidden sm:inline-flex backdrop-blur-xl p-3 items-center gap-2 rounded-lg shadow-lg bg-white/80 dark:bg-midnight-900/95 border border-gray-200 dark:border-white/10 hover:bg-white/90 dark:hover:bg-midnight-800/90 transition-colors"
              title={showMarkersList ? 'Hide markers list' : 'Show markers list'}
            >
              <svg className="w-5 h-5 text-gray-900 dark:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
              </svg>
              <span className="text-sm font-medium text-gray-900 dark:text-white">
                {markersCount} {markersCount === 1 ? 'Marker' : 'Markers'}
              </span>
            </button>
          )}

          {/* Regions Legend - show when regions exist */}
          {regions.length > 0 && (
            <div className="backdrop-blur-xl rounded-lg shadow-lg bg-white/80 dark:bg-midnight-900/95 border border-gray-200 dark:border-white/10 p-2">
              <p className="text-xs font-medium text-gray-500 dark:text-midnight-400 mb-1.5 px-1">Territories</p>
              <div className="space-y-1">
                {regions.map((region) => (
                  <div key={region.id} className="flex items-center gap-2 px-1">
                    <div 
                      className="w-3 h-3 rounded-sm border border-white/50"
                      style={{ backgroundColor: region.color }}
                    />
                    <span className="text-xs text-gray-700 dark:text-gray-300 truncate max-w-[120px]">
                      {region.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
