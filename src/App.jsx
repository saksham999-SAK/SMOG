// InvisibleSmog.jsx
// Complete React Component for Invisible Smog Route Planner
// Copy this entire file into your VS Code

import React, { useState } from 'react';
import { MapPin, Navigation, Leaf, Wind, Clock, TrendingDown, ChevronDown, ChevronUp, Info } from 'lucide-react';

const InvisibleSmog = () => {
  const [startLocation, setStartLocation] = useState('Civil Lines, Nagpur');
  const [endLocation, setEndLocation] = useState('Sitabuldi, Nagpur');
  const [showResults, setShowResults] = useState(false);
  const [loading, setLoading] = useState(false);
  const [expandedFastest, setExpandedFastest] = useState(false);
  const [expandedCleanest, setExpandedCleanest] = useState(false);

  // Sample AQI data - Replace with API calls
  const aqiStations = [
    { name: 'Civil Lines', aqi: 118, pm25: 33.7 },
    { name: 'Dharampeth', aqi: 142, pm25: 40.6 },
    { name: 'Sitabuldi', aqi: 167, pm25: 47.7 },
    { name: 'Itwari', aqi: 178, pm25: 50.9 },
    { name: 'Sadar', aqi: 153, pm25: 43.7 }
  ];

  // Sample route data - Replace with route calculation
  const fastestRoute = {
    roads: [
      { name: 'Central Avenue', pollution: 0.72, speed: 15, length: 3.2 },
      { name: 'Wardha Road', pollution: 0.68, speed: 35, length: 5.1 },
      { name: 'Kamptee Road', pollution: 0.75, speed: 20, length: 4.3 }
    ],
    metrics: { time: 18, distance: 12.6, exposure: 122 }
  };

  const cleanestRoute = {
    roads: [
      { name: 'Outer Ring Road', pollution: 0.35, speed: 55, length: 8.2 },
      { name: 'Amravati Road', pollution: 0.42, speed: 40, length: 6.5 },
      { name: 'Seminary Hills Road', pollution: 0.38, speed: 35, length: 2.8 }
    ],
    metrics: { time: 21, distance: 17.5, exposure: 76 }
  };

  const benefit = Math.round(
    ((fastestRoute.metrics.exposure - cleanestRoute.metrics.exposure) / 
    fastestRoute.metrics.exposure) * 100
  );

  // Handle route finding
  const handleFindRoute = async () => {
    setLoading(true);
    
    // Simulate API call - Replace with actual backend call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setLoading(false);
    setShowResults(true);
  };

  // Helper function for AQI colors
  const getAQIColor = (aqi) => {
    if (aqi <= 50) return '#2E7D32';
    if (aqi <= 100) return '#66BB6A';
    if (aqi <= 150) return '#FFA726';
    if (aqi <= 200) return '#EF5350';
    return '#C62828';
  };

  // Helper function for pollution colors
  const getPollutionColor = (pollution) => {
    if (pollution < 0.4) return '#2E7D32';
    if (pollution < 0.6) return '#FFA726';
    return '#EF5350';
  };

  return (
    <div style={styles.container}>
      {/* Header */}
      <header style={styles.header}>
        <div style={styles.headerContent}>
          <div style={styles.headerTitle}>
            <Leaf size={32} color="#2E7D32" strokeWidth={2} />
            <h1 style={styles.h1}>Invisible Smog</h1>
          </div>
          <p style={styles.subtitle}>Clean Route Navigation System</p>
          <div style={styles.liveIndicator}>
            <div style={styles.liveDot} />
            <span style={styles.liveText}>
              Live data from government sensors and traffic systems
            </span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div style={styles.mainContent}>
        <div style={styles.gridLayout}>
          
          {/* Left Sidebar */}
          <div style={styles.sidebar}>
            
            {/* Route Planning Card */}
            <div style={styles.card}>
              <h2 style={styles.cardTitle}>
                <MapPin size={20} color="#2E7D32" />
                Route Planning
              </h2>
              
              <div style={styles.inputGroup}>
                <label style={styles.label}>Start Location</label>
                <input
                  type="text"
                  value={startLocation}
                  onChange={(e) => setStartLocation(e.target.value)}
                  style={styles.input}
                  placeholder="Enter start location"
                />
              </div>

              <div style={styles.inputGroup}>
                <label style={styles.label}>Destination</label>
                <input
                  type="text"
                  value={endLocation}
                  onChange={(e) => setEndLocation(e.target.value)}
                  style={styles.input}
                  placeholder="Enter destination"
                />
              </div>

              <button
                onClick={handleFindRoute}
                disabled={loading}
                style={{
                  ...styles.button,
                  ...(loading ? styles.buttonDisabled : {})
                }}
              >
                {loading ? (
                  'Processing...'
                ) : (
                  <>
                    <Navigation size={18} />
                    Use Clean Route
                  </>
                )}
              </button>
            </div>

            {/* Current Air Quality Card */}
            <div style={styles.card}>
              <h2 style={styles.cardTitle}>
                <Wind size={20} color="#2E7D32" />
                Current Air Quality
              </h2>
              
              <div style={styles.aqiCard}>
                <div style={styles.aqiLabel}>City Average</div>
                <div style={styles.aqiValue}>
                  {Math.round(
                    aqiStations.reduce((sum, s) => sum + s.aqi, 0) / aqiStations.length
                  )}
                </div>
                <div style={styles.aqiLabel}>AQI (Moderate)</div>
              </div>

              <div style={styles.statsText}>
                <div style={styles.statRow}>
                  <strong style={styles.statLabel}>Monitoring Stations:</strong> {aqiStations.length}
                </div>
                <div style={styles.statRow}>
                  <strong style={styles.statLabel}>Roads Analyzed:</strong> 10
                </div>
                <div style={styles.statRow}>
                  <strong style={styles.statLabel}>Last Updated:</strong>{' '}
                  {new Date().toLocaleTimeString('en-US', { 
                    hour: '2-digit', 
                    minute: '2-digit' 
                  })}
                </div>
              </div>
            </div>

            {/* AQI Stations List */}
            <div style={styles.card}>
              <h2 style={styles.cardTitle}>
                <Info size={20} color="#2E7D32" />
                AQI Stations
              </h2>
              
              {aqiStations.map((station, idx) => (
                <div key={idx} style={styles.stationCard}>
                  <div style={styles.stationHeader}>
                    <span style={styles.stationName}>{station.name}</span>
                    <span 
                      style={{
                        ...styles.stationAQI,
                        color: getAQIColor(station.aqi)
                      }}
                    >
                      {station.aqi}
                    </span>
                  </div>
                  <div style={styles.stationPM}>PM2.5: {station.pm25} µg/m³</div>
                  <div style={styles.progressBar}>
                    <div 
                      style={{
                        ...styles.progressFill,
                        width: `${Math.min((station.aqi / 300) * 100, 100)}%`,
                        background: getAQIColor(station.aqi)
                      }} 
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content Area */}
          <div style={styles.mainArea}>
            
            {showResults ? (
              <>
                {/* Route Comparison */}
                <div style={styles.card}>
                  <h2 style={styles.mainTitle}>Route Comparison Results</h2>

                  <div style={styles.comparisonGrid}>
                    
                    {/* Fastest Route */}
                    <div style={styles.routeCardFastest}>
                      <h3 style={styles.routeTitle}>
                        <Clock size={20} />
                        Fastest Route
                      </h3>

                      <div style={styles.metricsContainer}>
                        <div style={styles.metricRow}>
                          <span style={styles.metricLabel}>Travel Time</span>
                          <strong style={styles.metricValueBlue}>
                            {fastestRoute.metrics.time} min
                          </strong>
                        </div>
                        <div style={styles.metricRow}>
                          <span style={styles.metricLabel}>Distance</span>
                          <strong style={styles.metricValueBlue}>
                            {fastestRoute.metrics.distance} km
                          </strong>
                        </div>
                        <div style={styles.metricRow}>
                          <span style={styles.metricLabel}>Pollution Exposure</span>
                          <strong style={styles.metricValueRed}>
                            {fastestRoute.metrics.exposure} units
                          </strong>
                        </div>
                      </div>

                      <button
                        onClick={() => setExpandedFastest(!expandedFastest)}
                        style={styles.expandButton}
                      >
                        {expandedFastest ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                        {expandedFastest ? 'Hide' : 'View'} Road Details
                      </button>

                      {expandedFastest && (
                        <div style={styles.roadDetails}>
                          {fastestRoute.roads.map((road, idx) => (
                            <div key={idx} style={styles.roadCard}>
                              <div style={styles.roadName}>{road.name}</div>
                              <div style={styles.roadInfo}>
                                {road.length} km • {road.speed} km/h • Pollution:{' '}
                                {(road.pollution * 100).toFixed(0)}%
                              </div>
                              <div style={styles.pollutionBar}>
                                <div
                                  style={{
                                    ...styles.pollutionFill,
                                    width: `${road.pollution * 100}%`,
                                    background: getPollutionColor(road.pollution)
                                  }}
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Cleanest Route */}
                    <div style={styles.routeCardCleanest}>
                      <h3 style={styles.routeTitleGreen}>
                        <Leaf size={20} />
                        Clean Route (Recommended)
                      </h3>

                      <div style={styles.metricsContainer}>
                        <div style={styles.metricRow}>
                          <span style={styles.metricLabel}>Travel Time</span>
                          <strong style={styles.metricValueGreen}>
                            {cleanestRoute.metrics.time} min
                          </strong>
                        </div>
                        <div style={styles.metricRow}>
                          <span style={styles.metricLabel}>Distance</span>
                          <strong style={styles.metricValueGreen}>
                            {cleanestRoute.metrics.distance} km
                          </strong>
                        </div>
                        <div style={styles.metricRow}>
                          <span style={styles.metricLabel}>Pollution Exposure</span>
                          <strong style={styles.metricValueGreen}>
                            {cleanestRoute.metrics.exposure} units
                          </strong>
                        </div>
                      </div>

                      <button
                        onClick={() => setExpandedCleanest(!expandedCleanest)}
                        style={styles.expandButtonGreen}
                      >
                        {expandedCleanest ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                        {expandedCleanest ? 'Hide' : 'View'} Road Details
                      </button>

                      {expandedCleanest && (
                        <div style={styles.roadDetailsGreen}>
                          {cleanestRoute.roads.map((road, idx) => (
                            <div key={idx} style={styles.roadCard}>
                              <div style={styles.roadName}>{road.name}</div>
                              <div style={styles.roadInfo}>
                                {road.length} km • {road.speed} km/h • Pollution:{' '}
                                {(road.pollution * 100).toFixed(0)}%
                              </div>
                              <div style={styles.pollutionBar}>
                                <div
                                  style={{
                                    ...styles.pollutionFill,
                                    width: `${road.pollution * 100}%`,
                                    background: getPollutionColor(road.pollution)
                                  }}
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Health Benefit Badge */}
                  <div style={styles.benefitBadge}>
                    <div style={styles.benefitHeader}>
                      <TrendingDown size={24} color="#FFFFFF" />
                      <h3 style={styles.benefitTitle}>Health Benefit</h3>
                    </div>
                    <div style={styles.benefitPercent}>{benefit}% Less Pollution</div>
                    <div style={styles.benefitSubtext}>
                      Trade-off: +{cleanestRoute.metrics.time - fastestRoute.metrics.time} minutes travel time
                    </div>
                  </div>
                </div>

                {/* Map Visualization */}
                <div style={styles.card}>
                  <h2 style={styles.mainTitle}>Route Visualization</h2>

                  <div style={styles.mapLegend}>
                    <div style={styles.legendItem}>
                      <div style={{...styles.legendLine, background: '#1565C0'}} />
                      <span style={styles.legendText}>Fastest Route</span>
                    </div>
                    <div style={styles.legendItem}>
                      <div style={{...styles.legendLine, background: '#2E7D32'}} />
                      <span style={styles.legendText}>Clean Route</span>
                    </div>
                  </div>

                  <div style={styles.mapContainer}>
                    <div style={styles.mapStartMarker}>
                      📍 Start: {startLocation}
                    </div>
                    <div style={styles.mapEndMarker}>
                      🎯 End: {endLocation}
                    </div>
                    <svg style={styles.mapSvg}>
                      <path
                        d="M 50 100 Q 300 150, 550 400"
                        stroke="#1565C0"
                        strokeWidth="6"
                        fill="none"
                      />
                      <path
                        d="M 50 100 Q 200 250, 550 400"
                        stroke="#2E7D32"
                        strokeWidth="6"
                        fill="none"
                      />
                      <circle cx="150" cy="140" r="8" fill="#EF5350" opacity="0.7" />
                      <circle cx="300" cy="180" r="8" fill="#EF5350" opacity="0.7" />
                      <circle cx="120" cy="170" r="8" fill="#2E7D32" opacity="0.7" />
                      <circle cx="200" cy="280" r="8" fill="#2E7D32" opacity="0.7" />
                    </svg>
                  </div>
                </div>
              </>
            ) : (
              <div style={styles.emptyState}>
                <Leaf size={64} color="#C8E6C9" strokeWidth={1.5} />
                <h2 style={styles.emptyTitle}>Enter Your Route Details</h2>
                <p style={styles.emptyText}>
                  Click "Use Clean Route" to analyze pollution levels and find the healthiest path
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div style={styles.footer}>
          <h3 style={styles.footerTitle}>Data Sources & Methodology</h3>
          <div style={styles.footerGrid}>
            <div>
              <div style={styles.footerLabel}>Air Quality Data</div>
              <div style={styles.footerText}>
                Real-time AQI from WAQI and OpenAQ government stations
              </div>
            </div>
            <div>
              <div style={styles.footerLabel}>Traffic Analysis</div>
              <div style={styles.footerText}>
                Live congestion data and speed metrics
              </div>
            </div>
            <div>
              <div style={styles.footerLabel}>Pollution Model</div>
              <div style={styles.footerText}>
                40% AQI + 30% Traffic + 20% Weather + 10% Baseline
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Styles object
const styles = {
  container: {
    minHeight: '100vh',
    background: '#FFFFFF',
    fontFamily: 'system-ui, -apple-system, sans-serif'
  },
  header: {
    background: '#FFFFFF',
    borderBottom: '2px solid #E8F5E9',
    padding: '24px 40px'
  },
  headerContent: {
    maxWidth: '1400px',
    margin: '0 auto'
  },
  headerTitle: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    marginBottom: '8px'
  },
  h1: {
    margin: 0,
    fontSize: '32px',
    fontWeight: '600',
    color: '#1B5E20'
  },
  subtitle: {
    margin: 0,
    fontSize: '16px',
    color: '#424242'
  },
  liveIndicator: {
    marginTop: '16px',
    padding: '8px 16px',
    background: '#E8F5E9',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    border: '1px solid #C8E6C9'
  },
  liveDot: {
    width: '8px',
    height: '8px',
    background: '#2E7D32',
    borderRadius: '50%'
  },
  liveText: {
    fontSize: '13px',
    color: '#1B5E20',
    fontWeight: '500'
  },
  mainContent: {
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '32px 40px'
  },
  gridLayout: {
    display: 'grid',
    gridTemplateColumns: '350px 1fr',
    gap: '32px'
  },
  sidebar: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px'
  },
  card: {
    background: '#FFFFFF',
    border: '2px solid #E8F5E9',
    padding: '24px'
  },
  cardTitle: {
    margin: '0 0 20px 0',
    fontSize: '18px',
    fontWeight: '600',
    color: '#1B5E20',
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
  },
  inputGroup: {
    marginBottom: '16px'
  },
  label: {
    display: 'block',
    marginBottom: '8px',
    fontSize: '14px',
    fontWeight: '500',
    color: '#424242'
  },
  input: {
    width: '100%',
    padding: '12px',
    border: '2px solid #C8E6C9',
    fontSize: '14px',
    outline: 'none',
    boxSizing: 'border-box'
  },
  button: {
    width: '100%',
    padding: '14px',
    background: '#2E7D32',
    color: '#FFFFFF',
    border: 'none',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px'
  },
  buttonDisabled: {
    background: '#C8E6C9',
    cursor: 'not-allowed'
  },
  aqiCard: {
    padding: '16px',
    background: '#F1F8E9',
    border: '1px solid #DCEDC8',
    marginBottom: '16px'
  },
  aqiLabel: {
    fontSize: '13px',
    color: '#558B2F'
  },
  aqiValue: {
    fontSize: '36px',
    fontWeight: '700',
    color: '#2E7D32',
    margin: '4px 0'
  },
  statsText: {
    fontSize: '13px',
    color: '#424242',
    lineHeight: '1.6'
  },
  statRow: {
    marginBottom: '8px'
  },
  statLabel: {
    color: '#1B5E20'
  },
  stationCard: {
    marginBottom: '12px',
    padding: '12px',
    background: '#FAFAFA',
    border: '1px solid #E0E0E0'
  },
  stationHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '8px'
  },
  stationName: {
    fontSize: '14px',
    fontWeight: '500',
    color: '#212121'
  },
  stationAQI: {
    fontSize: '18px',
    fontWeight: '700'
  },
  stationPM: {
    fontSize: '12px',
    color: '#616161',
    marginBottom: '8px'
  },
  progressBar: {
    marginTop: '8px',
    height: '4px',
    background: '#E0E0E0',
    overflow: 'hidden'
  },
  progressFill: {
    height: '100%'
  },
  mainArea: {
    display: 'flex',
    flexDirection: 'column',
    gap: '32px'
  },
  mainTitle: {
    margin: '0 0 24px 0',
    fontSize: '22px',
    fontWeight: '600',
    color: '#1B5E20'
  },
  comparisonGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '20px',
    marginBottom: '24px'
  },
  routeCardFastest: {
    border: '2px solid #BBDEFB',
    background: '#E3F2FD',
    padding: '20px'
  },
  routeTitle: {
    margin: '0 0 16px 0',
    fontSize: '18px',
    fontWeight: '600',
    color: '#1565C0',
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
  },
  metricsContainer: {
    marginBottom: '12px'
  },
  metricRow: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '8px'
  },
  metricLabel: {
    fontSize: '14px',
    color: '#424242'
  },
  metricValueBlue: {
    fontSize: '16px',
    color: '#1565C0'
  },
  metricValueRed: {
    fontSize: '16px',
    color: '#D32F2F'
  },
  expandButton: {
    width: '100%',
    padding: '10px',
    background: '#FFFFFF',
    border: '1px solid #BBDEFB',
    color: '#1565C0',
    fontSize: '13px',
    fontWeight: '500',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '6px'
  },
  roadDetails: {
    marginTop: '16px',
    paddingTop: '16px',
    borderTop: '1px solid #BBDEFB'
  },
  routeCardCleanest: {
    border: '2px solid #C8E6C9',
    background: '#E8F5E9',
    padding: '20px'
  },
  routeTitleGreen: {
    margin: '0 0 16px 0',
    fontSize: '18px',
    fontWeight: '600',
    color: '#2E7D32',
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
  },
  metricValueGreen: {
    fontSize: '16px',
    color: '#2E7D32'
  },
  expandButtonGreen: {
    width: '100%',
    padding: '10px',
    background: '#FFFFFF',
    border: '1px solid #C8E6C9',
    color: '#2E7D32',
    fontSize: '13px',
    fontWeight: '500',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '6px'
  },
  roadDetailsGreen: {
    marginTop: '16px',
    paddingTop: '16px',
    borderTop: '1px solid #C8E6C9'
  },
  roadCard: {
    marginBottom: '12px',
    padding: '12px',
    background: '#FFFFFF',
    border: '1px solid #E0E0E0'
  },
  roadName: {
    fontSize: '14px',
    fontWeight: '500',
    color: '#212121',
    marginBottom: '8px'
  },
  roadInfo: {
    fontSize: '12px',
    color: '#616161',
    marginBottom: '8px'
  },
  pollutionBar: {
    height: '6px',
    background: '#F5F5F5',
    overflow: 'hidden'
  },
  pollutionFill: {
    height: '100%'
  },
  benefitBadge: {
    background: '#2E7D32',
    padding: '28px',
    textAlign: 'center'
  },
  benefitHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    marginBottom: '8px'
  },
  benefitTitle: {
    margin: 0,
    fontSize: '20px',
    fontWeight: '600',
    color: '#FFFFFF'
  },
  benefitPercent: {
    fontSize: '48px',
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: '8px'
  },
  benefitSubtext: {
    fontSize: '15px',
    color: '#C8E6C9'
  },
  mapLegend: {
    display: 'flex',
    gap: '24px',
    marginBottom: '20px',
    padding: '16px',
    background: '#F5F5F5',
    border: '1px solid #E0E0E0'
  },
  legendItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
  },
  legendLine: {
    width: '24px',
    height: '4px'
  },
  legendText: {
    fontSize: '13px',
    color: '#424242'
  },
  mapContainer: {
    height: '500px',
    background: '#FAFAFA',
    border: '1px solid #E0E0E0',
    position: 'relative'
  },
  mapStartMarker: {
    position: 'absolute',
    top: '50px',
    left: '50px',
    background: '#2E7D32',
    color: '#FFFFFF',
    padding: '8px 12px',
    fontSize: '13px',
    fontWeight: '600'
  },
  mapEndMarker: {
    position: 'absolute',
    bottom: '50px',
    right: '50px',
    background: '#D32F2F',
    color: '#FFFFFF',
    padding: '8px 12px',
    fontSize: '13px',
    fontWeight: '600'
  },
  mapSvg: {
    width: '100%',
    height: '100%'
  },
  emptyState: {
    background: '#F5F5F5',
    border: '2px solid #E0E0E0',
    padding: '80px 40px',
    textAlign: 'center'
  },
  emptyTitle: {
    margin: '24px 0 12px 0',
    fontSize: '24px',
    fontWeight: '600',
    color: '#424242'
  },
  emptyText: {
    margin: 0,
    fontSize: '15px',
    color: '#757575'
  },
  footer: {
    marginTop: '40px',
    padding: '28px',
    background: '#FFFFFF',
    border: '2px solid #E8F5E9',
    textAlign: 'center'
  },
  footerTitle: {
    margin: '0 0 16px 0',
    fontSize: '18px',
    fontWeight: '600',
    color: '#1B5E20'
  },
  footerGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '24px',
    maxWidth: '900px',
    margin: '0 auto'
  },
  footerLabel: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#2E7D32',
    marginBottom: '8px'
  },
  footerText: {
    fontSize: '13px',
    color: '#616161',
    lineHeight: '1.5'
  }
};

export default InvisibleSmog;