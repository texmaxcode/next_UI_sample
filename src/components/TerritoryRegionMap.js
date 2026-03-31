'use client';

import { useEffect, useRef, useState } from 'react';
import { MapContainer, TileLayer, useMap, FeatureGroup, Polygon, Popup } from 'react-leaflet';
import { EditControl } from 'react-leaflet-draw';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import 'leaflet-draw/dist/leaflet.draw.css';

// Fix for default marker icons in Next.js
if (typeof window !== 'undefined') {
  delete L.Icon.Default.prototype._getIconUrl;
  L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  });
  
  // Configure Leaflet Draw for better precision
  if (L.drawLocal) {
    L.drawLocal.draw.handlers.polygon.tooltip.start = 'Click to start drawing along streets';
    L.drawLocal.draw.handlers.polygon.tooltip.cont = 'Click to continue along street boundaries';
    L.drawLocal.draw.handlers.polygon.tooltip.end = 'Click first point to close the region';
    L.drawLocal.draw.handlers.rectangle.tooltip.start = 'Click and drag to draw a block';
  }
}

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

// Component to expose map instance
function MapController({ mapRef }) {
  const map = useMap();
  
  useEffect(() => {
    if (mapRef) {
      mapRef.current = map;
    }
  }, [map, mapRef]);

  return null;
}

// Component for drawing tools (Admin only) with precision settings
function DrawingTools({ onRegionCreated, selectedColor }) {
  const featureGroupRef = useRef(null);

  const handleCreated = (e) => {
    const { layer } = e;
    let coordinates;
    
    if (layer instanceof L.Rectangle) {
      coordinates = layer.getLatLngs()[0].map(latlng => [latlng.lat, latlng.lng]);
    } else {
      coordinates = layer.getLatLngs()[0].map(latlng => [latlng.lat, latlng.lng]);
    }
    
    if (onRegionCreated) {
      onRegionCreated(coordinates);
    }
    
    // Remove the drawn layer - we'll render it through React state
    if (featureGroupRef.current) {
      featureGroupRef.current.removeLayer(layer);
    }
  };

  return (
    <FeatureGroup ref={featureGroupRef}>
      <EditControl
        position="topleft"
        onCreated={handleCreated}
        draw={{
          rectangle: {
            shapeOptions: {
              color: selectedColor.color,
              fillColor: selectedColor.fillColor,
              fillOpacity: 0.4,
              weight: 3,
            },
            showArea: true,
            metric: false,
          },
          polygon: {
            shapeOptions: {
              color: selectedColor.color,
              fillColor: selectedColor.fillColor,
              fillOpacity: 0.4,
              weight: 3,
            },
            allowIntersection: false,
            showArea: true,
            showLength: true,
            metric: false,
            icon: new L.DivIcon({
              iconSize: new L.Point(10, 10),
              className: 'leaflet-div-icon leaflet-editing-icon'
            }),
          },
          circle: false,
          circlemarker: false,
          marker: false,
          polyline: false,
        }}
        edit={{
          edit: false,
          remove: false,
        }}
      />
    </FeatureGroup>
  );
}

// Component for a single region polygon with edit capability
function RegionPolygon({ region, isAdmin, onDelete, onEdit, onUpdateCoordinates }) {
  const [isHovered, setIsHovered] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const polygonRef = useRef(null);
  const editingInitializedRef = useRef(false);
  const isSavingRef = useRef(false);

  const handleEditToggle = () => {
    if (isEditing && polygonRef.current) {
      // We're saving - disable editing and get coordinates
      isSavingRef.current = true;
      const layer = polygonRef.current;
      if (layer.editing) {
        layer.editing.disable();
      }
      const newCoords = layer.getLatLngs()[0].map(latlng => [latlng.lat, latlng.lng]);
      if (onUpdateCoordinates) {
        onUpdateCoordinates(region.id, newCoords);
      }
      editingInitializedRef.current = false;
      setIsEditing(false);
      // Reset saving flag after a short delay
      setTimeout(() => {
        isSavingRef.current = false;
      }, 100);
    } else {
      // We're starting to edit
      setIsEditing(true);
    }
  };

  // Handle editing state changes and coordinate updates
  useEffect(() => {
    if (!polygonRef.current || isSavingRef.current) {
      return;
    }

    const layer = polygonRef.current;
    
    // Use a timeout to ensure the layer is fully initialized
    const timer = setTimeout(() => {
      if (!layer || !layer._map) {
        return;
      }

      if (isEditing) {
        // Enable editing mode - always reinitialize to ensure it works after coordinate updates
        try {
          // Disable and remove existing editing if present
          if (layer.editing) {
            try {
              layer.editing.disable();
            } catch (e) {
              // Ignore errors when disabling
            }
            // Remove the editing handler
            delete layer.editing;
          }
          
          // Initialize new editing handler
          if (L.Edit && L.Edit.Poly) {
            layer.editing = new L.Edit.Poly(layer, {});
            layer.editing.enable();
            editingInitializedRef.current = true;
          }
        } catch (e) {
          console.error('Error initializing/enabling editing:', e);
          editingInitializedRef.current = false;
        }
      } else {
        // Disable editing mode
        if (layer.editing) {
          try {
            layer.editing.disable();
          } catch (e) {
            // Ignore errors when disabling
          }
        }
        editingInitializedRef.current = false;
      }
    }, 100);
    
    return () => {
      clearTimeout(timer);
    };
  }, [isEditing, region.coordinates]);

  return (
    <Polygon
      ref={polygonRef}
      positions={region.coordinates}
      pathOptions={{
        color: isEditing ? '#ffffff' : region.color,
        fillColor: region.fillColor,
        fillOpacity: isHovered ? 0.6 : 0.4,
        weight: isEditing ? 4 : (isHovered ? 4 : 3),
        dashArray: isEditing ? '10, 10' : null,
      }}
      eventHandlers={{
        mouseover: () => setIsHovered(true),
        mouseout: () => setIsHovered(false),
      }}
    >
      <Popup>
        <div className="min-w-[200px] sm:min-w-[220px]">
          <div className="flex items-center gap-1.5 sm:gap-2 mb-1.5 sm:mb-2">
            <div 
              className="w-3 h-3 sm:w-4 sm:h-4 rounded-full border-2 border-white shadow"
              style={{ backgroundColor: region.color }}
            />
            <span className="font-semibold text-sm sm:text-base text-gray-900 dark:text-white">
              {region.name}
            </span>
          </div>
          {region.assignedTo && (
            <p className="text-xs sm:text-sm text-gray-600 dark:text-midnight-400 mb-1.5 sm:mb-2">
              Assigned to: <span className="font-medium">{region.assignedTo}</span>
            </p>
          )}
          {region.description && (
            <p className="text-xs sm:text-sm text-gray-600 dark:text-midnight-400 mb-1.5 sm:mb-2">
              {region.description}
            </p>
          )}
          <p className="text-xs text-gray-500 dark:text-midnight-500 mb-0.5 sm:mb-1">
            Points: {region.coordinates.length}
          </p>
          <p className="text-xs text-gray-500 dark:text-midnight-500">
            Created: {new Date(region.createdAt).toLocaleDateString()}
          </p>
          {isAdmin && (
            <div className="flex flex-col gap-1.5 sm:gap-2 mt-2 sm:mt-3 pt-2 sm:pt-3 border-t border-gray-200 dark:border-midnight-700">
              <div className="flex gap-1.5 sm:gap-2">
                <button
                  onClick={() => onEdit && onEdit(region)}
                  className="flex-1 px-2 py-1 sm:px-3 sm:py-1.5 text-xs sm:text-sm font-medium rounded-md sm:rounded-lg bg-ember-500/10 text-ember-500 hover:bg-ember-500/20 transition-colors"
                >
                  Edit Info
                </button>
                <button
                  onClick={() => onDelete && onDelete(region.id)}
                  className="flex-1 px-2 py-1 sm:px-3 sm:py-1.5 text-xs sm:text-sm font-medium rounded-md sm:rounded-lg bg-red-500/10 text-red-500 hover:bg-red-500/20 transition-colors"
                >
                  Delete
                </button>
              </div>
              <button
                onClick={handleEditToggle}
                className={`w-full px-2 py-1 sm:px-3 sm:py-1.5 text-xs sm:text-sm font-medium rounded-md sm:rounded-lg transition-colors ${
                  isEditing 
                    ? 'bg-green-500/20 text-green-500 hover:bg-green-500/30' 
                    : 'bg-blue-500/10 text-blue-500 hover:bg-blue-500/20'
                }`}
              >
                {isEditing ? '✓ Save Boundary' : '⬡ Edit Boundary'}
              </button>
            </div>
          )}
        </div>
      </Popup>
    </Polygon>
  );
}

export default function TerritoryRegionMap({
  mapRef,
  center,
  regions,
  isAdmin,
  selectedColor,
  onSelectColor,
  onRegionCreated,
  onRegionDeleted,
  onRegionEdit,
  onRegionCoordinatesUpdate,
  onZoomToLocation,
  onToggleRegionsList,
  regionsCount,
}) {
  const [mapStyle, setMapStyle] = useState('streets');

  return (
    <div style={{ position: 'relative', height: '100%', width: '100%' }}>
      <MapContainer
        center={center}
        zoom={17}
        style={{ height: '100%', width: '100%' }}
        zoomControl={false}
        doubleClickZoom={false}
      >
        {/* Map tiles based on selected style */}
        {mapStyle === 'streets' && (
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            maxZoom={20}
          />
        )}
        {mapStyle === 'satellite' && (
          <TileLayer
            attribution='&copy; <a href="https://www.esri.com/">Esri</a>'
            url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
            maxZoom={20}
          />
        )}
        {mapStyle === 'hybrid' && (
          <>
            <TileLayer
              attribution='&copy; <a href="https://www.esri.com/">Esri</a>'
              url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
              maxZoom={20}
            />
            <TileLayer
              url="https://{s}.basemaps.cartocdn.com/light_only_labels/{z}/{x}/{y}{r}.png"
              maxZoom={20}
            />
          </>
        )}
        
        {/* Map controller */}
        <MapController mapRef={mapRef} />
        
        {/* Drawing tools - Admin only */}
        {isAdmin && (
          <DrawingTools
            selectedColor={selectedColor}
            onRegionCreated={onRegionCreated}
          />
        )}
        
        {/* Render saved regions */}
        {regions.map((region) => (
          <RegionPolygon
            key={region.id}
            region={region}
            isAdmin={isAdmin}
            onDelete={onRegionDeleted}
            onEdit={onRegionEdit}
            onUpdateCoordinates={onRegionCoordinatesUpdate}
          />
        ))}
      </MapContainer>
      
      {/* Top toolbar */}
      <div className="absolute top-2 sm:top-3 left-2 sm:left-3 right-2 sm:right-3 pointer-events-none" style={{ zIndex: 1000 }}>
        <div className="flex items-start justify-between gap-2 sm:gap-3">
          {/* Left side controls */}
          <div className="flex flex-col gap-1.5 sm:gap-2 pointer-events-auto">
            {/* Map style toggle */}
            <div className="backdrop-blur-xl rounded-lg sm:rounded-xl shadow-lg bg-white/95 dark:bg-midnight-900/95 border border-gray-200 dark:border-white/10 p-1 sm:p-1.5 flex gap-0.5 sm:gap-1">
              <button
                onClick={() => setMapStyle('streets')}
                className={`px-2 py-1.5 sm:px-3 sm:py-2 rounded-md sm:rounded-lg text-xs sm:text-sm font-medium transition-all ${
                  mapStyle === 'streets'
                    ? 'bg-ember-500 text-white shadow-md'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-midnight-800'
                }`}
              >
                <span className="hidden sm:inline">🗺️ </span>Streets
              </button>
              <button
                onClick={() => setMapStyle('satellite')}
                className={`px-2 py-1.5 sm:px-3 sm:py-2 rounded-md sm:rounded-lg text-xs sm:text-sm font-medium transition-all ${
                  mapStyle === 'satellite'
                    ? 'bg-ember-500 text-white shadow-md'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-midnight-800'
                }`}
              >
                <span className="hidden sm:inline">🛰️ </span>Sat
              </button>
              <button
                onClick={() => setMapStyle('hybrid')}
                className={`px-2 py-1.5 sm:px-3 sm:py-2 rounded-md sm:rounded-lg text-xs sm:text-sm font-medium transition-all ${
                  mapStyle === 'hybrid'
                    ? 'bg-ember-500 text-white shadow-md'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-midnight-800'
                }`}
              >
                <span className="hidden sm:inline">🏷️ </span>Hybrid
              </button>
            </div>

            {/* Color selector - Admin only */}
            {isAdmin && onSelectColor && (
              <div className="backdrop-blur-xl rounded-lg sm:rounded-xl shadow-lg bg-white/95 dark:bg-midnight-900/95 border border-gray-200 dark:border-white/10 p-2 sm:p-3">
                <p className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-1.5 sm:mb-2">Region Color</p>
                <div className="flex gap-1 sm:gap-1.5">
                  {regionColors.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => onSelectColor(color)}
                      className={`w-5 h-5 sm:w-7 sm:h-7 rounded-full border-2 transition-all ${
                        selectedColor.name === color.name
                          ? 'border-white shadow-lg scale-110 ring-2 ring-ember-500'
                          : 'border-white/60 hover:scale-110'
                      }`}
                      style={{ backgroundColor: color.color }}
                      title={color.name}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right side controls */}
          <div className="flex flex-col gap-1.5 sm:gap-2 pointer-events-auto items-end">
            {/* Zoom controls */}
            <div className="backdrop-blur-xl rounded-lg sm:rounded-xl shadow-lg bg-white/95 dark:bg-midnight-900/95 border border-gray-200 dark:border-white/10 p-0.5 sm:p-1 flex flex-col">
              <button
                onClick={() => mapRef.current?.zoomIn()}
                className="p-1.5 sm:p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-midnight-800 rounded-md sm:rounded-lg transition-colors"
                title="Zoom in"
              >
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
              </button>
              <button
                onClick={() => mapRef.current?.zoomOut()}
                className="p-1.5 sm:p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-midnight-800 rounded-md sm:rounded-lg transition-colors"
                title="Zoom out"
              >
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                </svg>
              </button>
              {onZoomToLocation && (
                <button
                  onClick={onZoomToLocation}
                  className="p-1.5 sm:p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-midnight-800 rounded-md sm:rounded-lg transition-colors border-t border-gray-200 dark:border-midnight-700"
                  title="My location"
                >
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </button>
              )}
            </div>

            {/* Regions list toggle */}
            {onToggleRegionsList && (
              <button
                onClick={onToggleRegionsList}
                className="backdrop-blur-xl px-2.5 py-1.5 sm:px-4 sm:py-2.5 rounded-lg sm:rounded-xl shadow-lg bg-white/95 dark:bg-midnight-900/95 border border-gray-200 dark:border-white/10 hover:bg-gray-50 dark:hover:bg-midnight-800 transition-colors flex items-center gap-1.5 sm:gap-2"
              >
                <svg className="w-4 h-4 sm:w-5 sm:h-5 text-gray-700 dark:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                <span className="text-xs sm:text-sm font-medium text-gray-700 dark:text-white">
                  {regionsCount} {regionsCount === 1 ? 'Region' : 'Regions'}
                </span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Drawing instructions for Admin - bottom center */}
      {isAdmin && (
        <div className="absolute bottom-2 sm:bottom-4 left-1/2 -translate-x-1/2 pointer-events-none" style={{ zIndex: 999 }}>
          <div className="backdrop-blur-xl px-3 py-2 sm:px-5 sm:py-3 rounded-lg sm:rounded-xl shadow-lg bg-white/95 dark:bg-midnight-900/95 border border-gray-200 dark:border-white/10">
            <div className="flex items-center gap-1.5 sm:gap-3 text-xs sm:text-sm text-gray-600 dark:text-gray-300">
              <span className="hidden sm:inline">Select draw tool</span>
              <span className="sm:hidden">Draw</span>
              <span className="text-gray-400 hidden sm:inline">→</span>
              <span className="hidden sm:inline">Click street corners</span>
              <span className="text-gray-400 hidden sm:inline">→</span>
              <span className="hidden sm:inline">Click first point to close</span>
            </div>
          </div>
        </div>
      )}

      {/* Custom CSS for drawing tools - Positioned under color selector */}
      <style jsx global>{`
        /* Position draw controls on left side under color selector */
        .leaflet-top.leaflet-left {
          top: 12px !important;
          left: 12px !important;
        }
        .leaflet-draw {
          margin-top: 160px !important;
        }
        .leaflet-draw-section {
          background: transparent !important;
          border: none !important;
          margin: 0 !important;
        }
        .leaflet-draw-toolbar {
          background: rgba(255, 255, 255, 0.95) !important;
          backdrop-filter: blur(8px) !important;
          -webkit-backdrop-filter: blur(8px) !important;
          border: 1px solid rgba(229, 231, 235, 1) !important;
          border-radius: 12px !important;
          box-shadow: 0 4px 12px rgba(0,0,0,0.1) !important;
          padding: 4px !important;
          margin: 0 !important;
        }
        .leaflet-draw-toolbar a {
          background-color: transparent !important;
          border: none !important;
          border-radius: 8px !important;
          margin: 0 !important;
          width: 36px !important;
          height: 36px !important;
          line-height: 36px !important;
          box-shadow: none !important;
          transition: all 0.15s ease !important;
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
        }
        .leaflet-draw-toolbar a:first-child {
          border-bottom: 1px solid rgba(229, 231, 235, 0.5) !important;
          border-radius: 8px 8px 0 0 !important;
          margin-bottom: 2px !important;
          padding-bottom: 2px !important;
        }
        .leaflet-draw-toolbar a:hover {
          background-color: rgba(243, 244, 246, 1) !important;
        }
        .leaflet-draw-toolbar a span {
          filter: none !important;
          opacity: 0.6 !important;
        }
        .leaflet-draw-toolbar a:hover span {
          opacity: 1 !important;
        }
        /* Dark mode */
        .dark .leaflet-draw-toolbar,
        [data-theme="dark"] .leaflet-draw-toolbar {
          background: rgba(15, 23, 42, 0.95) !important;
          border-color: rgba(255, 255, 255, 0.1) !important;
        }
        .dark .leaflet-draw-toolbar a:first-child,
        [data-theme="dark"] .leaflet-draw-toolbar a:first-child {
          border-bottom-color: rgba(255, 255, 255, 0.1) !important;
        }
        .dark .leaflet-draw-toolbar a:hover,
        [data-theme="dark"] .leaflet-draw-toolbar a:hover {
          background-color: rgba(30, 41, 59, 1) !important;
        }
        .dark .leaflet-draw-toolbar a span,
        [data-theme="dark"] .leaflet-draw-toolbar a span {
          filter: invert(1) !important;
        }
        /* Actions menu */
        .leaflet-draw-actions {
          left: 50px !important;
          right: auto !important;
          top: 0 !important;
          background: rgba(15, 23, 42, 0.95) !important;
          backdrop-filter: blur(8px) !important;
          border-radius: 8px !important;
          padding: 4px !important;
          box-shadow: 0 4px 12px rgba(0,0,0,0.15) !important;
          border: 1px solid rgba(255,255,255,0.1) !important;
        }
        .leaflet-draw-actions li {
          margin: 2px 0 !important;
          display: block !important;
        }
        .leaflet-draw-actions a {
          background-color: rgba(107, 114, 128, 0.9) !important;
          color: white !important;
          border-radius: 6px !important;
          height: 28px !important;
          line-height: 28px !important;
          padding: 0 12px !important;
          font-weight: 500 !important;
          font-size: 12px !important;
          border: none !important;
          display: block !important;
          text-align: center !important;
        }
        .leaflet-draw-actions a:hover {
          background-color: rgba(75, 85, 99, 1) !important;
        }
        /* Tooltip */
        .leaflet-draw-tooltip {
          background: rgba(15, 23, 42, 0.95) !important;
          backdrop-filter: blur(8px) !important;
          border: 1px solid rgba(255,255,255,0.1) !important;
          border-radius: 8px !important;
          color: white !important;
          font-size: 12px !important;
          padding: 8px 12px !important;
          box-shadow: 0 4px 12px rgba(0,0,0,0.2) !important;
        }
        .leaflet-draw-tooltip-single {
          margin-top: -10px !important;
        }
        /* Editing icons - Make grab points more pronounced, less animation */
        .leaflet-editing-icon {
          background: #2563eb !important;
          border: 4px solid white !important;
          border-radius: 50% !important;
          width: 24px !important;
          height: 24px !important;
          margin-left: -12px !important;
          margin-top: -12px !important;
          box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.8), 0 6px 20px rgba(0,0,0,0.7) !important;
          cursor: grab !important;
        }
        .leaflet-editing-icon:hover {
          background: #1d4ed8 !important;
          cursor: grabbing !important;
        }
        /* Editing markers for polygon vertices */
        .leaflet-edit-marker-icon {
          background: #2563eb !important;
          border: 4px solid white !important;
          border-radius: 50% !important;
          width: 24px !important;
          height: 24px !important;
          box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.8), 0 6px 20px rgba(0,0,0,0.7) !important;
          cursor: grab !important;
        }
        .leaflet-edit-marker-icon:hover {
          background: #1d4ed8 !important;
          cursor: grabbing !important;
        }
        /* Middle markers (for adding new points) */
        .leaflet-edit-marker-selected {
          background: #059669 !important;
          border: 4px solid white !important;
          border-radius: 50% !important;
          width: 22px !important;
          height: 22px !important;
          box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.8), 0 6px 20px rgba(0,0,0,0.7) !important;
          cursor: crosshair !important;
        }
        .leaflet-edit-marker-selected:hover {
          background: #047857 !important;
        }
        .leaflet-marker-icon.leaflet-div-icon {
          background: transparent !important;
          border: none !important;
        }
        .leaflet-draw-guide-dash {
          background-color: #3b82f6 !important;
          opacity: 0.8 !important;
          stroke-width: 2px !important;
        }
        /* Make editing lines more visible */
        .leaflet-polyline,
        .leaflet-polygon {
          stroke-width: 3px !important;
        }
        .leaflet-editing .leaflet-polyline,
        .leaflet-editing .leaflet-polygon {
          stroke-width: 4px !important;
          stroke-dasharray: 10, 5 !important;
        }
        /* Hide default zoom */
        .leaflet-control-zoom {
          display: none !important;
        }
      `}</style>
    </div>
  );
}

export { regionColors };

