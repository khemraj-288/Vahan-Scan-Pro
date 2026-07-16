import React, { useState, useEffect } from 'react';

function App() {
  // Theme State
  const [theme, setTheme] = useState(localStorage.getItem('vs_theme') || 'dark');

  // Input & Query State
  const [plateVal, setPlateVal] = useState('');
  const [searchError, setSearchError] = useState('');
  
  // Loader State
  const [isScanning, setIsScanning] = useState(false);
  const [scanStep, setScanStep] = useState(0); // 0: validate, 1: routing, 2: decrypting, 3: fetching mobile
  const [scanProgress, setScanProgress] = useState(0);
  
  // Results State
  const [results, setResults] = useState(null);
  const [toastMsg, setToastMsg] = useState('');
  const [showToast, setShowToast] = useState(false);

  // Set Theme
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('vs_theme', theme);
  }, [theme]);

  // Loading Counter Animation
  useEffect(() => {
    let interval;
    if (isScanning) {
      setScanProgress(0);
      interval = setInterval(() => {
        setScanProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          return prev + 4;
        });
      }, 90);
    } else {
      setScanProgress(0);
    }
    return () => clearInterval(interval);
  }, [isScanning]);

  // Plate Input Formatter
  const handlePlateChange = (e) => {
    setSearchError('');
    const rawVal = e.target.value.toUpperCase();
    const formatted = formatPlateNumber(rawVal);
    setPlateVal(formatted);
  };

  const formatPlateNumber = (val) => {
    let clean = val.replace(/[^A-Z0-9]/g, "");
    if (clean.length === 0) return "";
    
    let state = clean.substring(0, Math.min(clean.length, 2));
    let rto = "";
    let middle = "";
    let end = "";
    
    if (clean.length > 2) {
      rto = clean.substring(2, Math.min(clean.length, 4));
    }
    
    if (clean.length > 4) {
      let remaining = clean.substring(4);
      let firstDigitIdx = remaining.search(/[0-9]/);
      if (firstDigitIdx === -1) {
        middle = remaining.substring(0, 3);
      } else if (firstDigitIdx === 0) {
        end = remaining.substring(0, 4);
      } else {
        middle = remaining.substring(0, Math.min(firstDigitIdx, 3));
        end = remaining.substring(firstDigitIdx, firstDigitIdx + 4);
      }
    }
    
    let parts = [state];
    if (rto) parts.push(rto);
    if (middle) parts.push(middle);
    if (end) parts.push(end);
    
    return parts.join(" ");
  };

  // Clipboard Copier
  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text)
      .then(() => {
        triggerToast(`Copied value: ${text}`);
      })
      .catch((err) => {
        console.error('Failed to copy', err);
      });
  };

  const triggerToast = (msg) => {
    setToastMsg(msg);
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 2200);
  };

  // Main Submit Handler
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    
    const cleanPlate = plateVal.replace(/\s+/g, "").toUpperCase();
    const regex = /^[A-Z]{2}[0-9]{2}[A-Z0-9]{3,7}$/;
    
    if (!regex.test(cleanPlate)) {
      setSearchError('Format Incorrect. Use: RJ13CE0311');
      return;
    }
    
    setSearchError('');
    triggerScanSequence(cleanPlate);
  };

  // Stepper Sequence
  const triggerScanSequence = (cleanPlate) => {
    setResults(null);
    setIsScanning(true);
    setScanStep(0); 
    
    setTimeout(() => setScanStep(1), 600);
    setTimeout(() => setScanStep(2), 1200);
    setTimeout(() => setScanStep(3), 1800);
    
    setTimeout(async () => {
      setScanStep(4);
      try {
        const vehicleData = await queryRTOBackend(cleanPlate);
        populateResults(vehicleData);
      } catch (err) {
        console.error("Query failed", err);
        setIsScanning(false);
        setSearchError(err.message || "Failed to fetch details from SMC RTO registry.");
        triggerToast("Query failed. Please verify plate details.");
      }
    }, 2400);
  };

  // Query Resolver
  const queryRTOBackend = async (cleanPlate) => {
    const backendUrl = import.meta.env.VITE_API_URL || "http://localhost:5001";
    const endpoint = `${backendUrl}/api/get_details`;
    
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        license_plate: cleanPlate
      })
    });
    
    if (!response.ok) {
      if (response.status === 404) {
        throw new Error("Vehicle details not found in SMC database.");
      }
      throw new Error(`Server returned error code: ${response.status}`);
    }
    
    const resData = await response.json();
    if (!resData.success) {
      throw new Error(resData.error || "RTO specs database not found.");
    }
    
    return mapBackendResponse(resData.data, cleanPlate);
  };

  const mapBackendResponse = (scraped, cleanPlate) => {
    let formattedPlate = cleanPlate;
    const match = cleanPlate.match(/^([A-Z]{2})([0-9]{2})([A-Z]{1,3})([0-9]{4})$/);
    if (match) {
      formattedPlate = `${match[1]}-${match[2]}-${match[3]}-${match[4]}`;
    }
    
    let vehicleAge = "NOT AVAILABLE";
    let regDateStr = scraped.regDate || "";
    if (regDateStr) {
      const parts = regDateStr.split("/");
      if (parts.length === 3) {
        const regDateObj = new Date(parseInt(parts[2]), parseInt(parts[1]) - 1, parseInt(parts[0]));
        const diffTime = Math.abs(Date.now() - regDateObj.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        const years = Math.floor(diffDays / 365);
        const months = Math.floor((diffDays % 365) / 30);
        vehicleAge = `${years} Y, ${months} M`;
      }
    }
    
    const stateName = scraped.rtoData && scraped.rtoData.statename ? scraped.rtoData.statename.toUpperCase() : "INDIA";
    const rtoLocation = scraped.regAuthority ? scraped.regAuthority.toUpperCase() : `${scraped.rtoCode || cleanPlate.substring(0, 4)}, ${stateName}`;
    
    return {
      registrationNumber: formattedPlate,
      ownerName: scraped.owner ? scraped.owner.toUpperCase() : "NOT AVAILABLE",
      fatherName: scraped.ownerFatherName ? scraped.ownerFatherName.toUpperCase() : "NOT AVAILABLE",
      mobileNumber: scraped.mobile ? scraped.mobile.toUpperCase() : "NOT AVAILABLE",
      ownerAddress: scraped.presentAddress ? scraped.presentAddress.toUpperCase() : "NOT AVAILABLE",
      ownerAddressPerm: scraped.permAddress ? scraped.permAddress.toUpperCase() : "NOT AVAILABLE",
      pincode: scraped.pincode ? scraped.pincode.toUpperCase() : "NOT AVAILABLE",
      vehicleMakerModel: `${scraped.manufacturer || ""} ${scraped.vehicle || ""} ${scraped.variant || ""}`.trim().toUpperCase() || "NOT AVAILABLE",
      manufacturer: scraped.manufacturer ? scraped.manufacturer.toUpperCase() : "NOT AVAILABLE",
      vehicleName: scraped.vehicle ? scraped.vehicle.toUpperCase() : "NOT AVAILABLE",
      variantDescription: scraped.variant ? scraped.variant.toUpperCase() : "NOT AVAILABLE",
      cubicCapacity: scraped.cubicCapacity || "NOT AVAILABLE",
      fuelType: scraped.fuelType ? scraped.fuelType.toUpperCase() : "NOT AVAILABLE",
      seatCapacity: scraped.seatCapacity || "NOT AVAILABLE",
      vehicleClass: scraped.vehicleClass ? scraped.vehicleClass.toUpperCase() : "NOT AVAILABLE",
      vehicleType: scraped.vehicleType ? scraped.vehicleType.toUpperCase() : "NOT AVAILABLE",
      chassisNumber: scraped.chassis ? scraped.chassis.toUpperCase() : "NOT AVAILABLE",
      engineNumber: scraped.engine ? scraped.engine.toUpperCase() : "NOT AVAILABLE",
      rtoLocation: rtoLocation,
      rtoCode: scraped.rtoCode ? scraped.rtoCode.toUpperCase() : "NOT AVAILABLE",
      stateName: stateName,
      registrationDate: regDateStr || "NOT AVAILABLE",
      vehicleAge: vehicleAge,
      financerName: scraped.financerName ? scraped.financerName.toUpperCase() : "NOT AVAILABLE",
      rcStatus: scraped.status === "100" || scraped.isActive ? "ACTIVE" : "INACTIVE",
      transKey: scraped.transKey || "NOT AVAILABLE",
      insuranceCompany: scraped.insuranceCompanyName ? scraped.insuranceCompanyName.toUpperCase() : "NOT AVAILABLE",
      insurancePolicyNumber: scraped.insurancePolicyNumber ? scraped.insurancePolicyNumber.toUpperCase() : "NOT AVAILABLE",
      insuranceExpiry: scraped.insuranceUpto || "NOT AVAILABLE",
      pucNumber: scraped.puccNumber ? scraped.puccNumber.toUpperCase() : "NOT AVAILABLE",
      pucExpiry: scraped.puccValidUpto || "NOT AVAILABLE"
    };
  };

  const populateResults = (data) => {
    setIsScanning(false);
    setResults(data);
  };

  return (
    <div className="app-container">
      {/* Premium Aurora Header */}
      <header className="app-header">
        <div className="logo-area">
          <div className="logo-glow-dot"></div>
          <div className="logo-text">
            <h1>Vahan<span>Scan</span> Pro</h1>
            <span className="logo-sub font-mono">Premium Vehicle Intelligence</span>
          </div>
        </div>
        
        <div className="header-actions">
          <div className="badge-pill" style={{ color: 'var(--text-green)', borderColor: 'rgba(52, 211, 153, 0.2)' }}>
            <span className="pulse-dot"></span>
            <span>Database Secure Link</span>
          </div>
          
          <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} className="icon-button" aria-label="Toggle Light/Dark Theme">
            {theme === 'dark' ? (
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line></svg>
            ) : (
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
            )}
          </button>
        </div>
      </header>

      {/* Main Container */}
      <main style={{ flex: 1, padding: '40px 0' }}>
        
        {/* Search State View */}
        {!isScanning && !results && (
          <section className="search-section">
            <div className="search-title">
              <h2>RTO Vehicle Identity Database</h2>
              <p>Retrieve vehicle logs, registry parameters, and registration records instantly.</p>
            </div>

            {/* Apple styled pill form */}
            <form onSubmit={handleSearchSubmit} className="search-form-pill">
              <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2.5" className="pill-input-icon"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
              <input type="text" className="pill-input" value={plateVal} onChange={handlePlateChange} placeholder="Enter License Plate..." maxLength="15" required />
              <button type="submit" className="pill-submit-btn">Search Core</button>
            </form>

            {searchError && <div className="error-bubble">{searchError}</div>}
          </section>
        )}

        {/* Minimalist Car Scanning Animation View */}
        {isScanning && (
          <section className="scanning-view-container">
            <div className="glass-car-card">
              {/* Tesla/Porsche-style vector car outline */}
              <svg viewBox="0 0 600 200" className="luxury-car-svg" width="100%" height="160" style={{ opacity: 0.12 + (scanProgress / 200) }}>
                <defs>
                  <linearGradient id="auroraGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#8B5CF6" />
                    <stop offset="100%" stopColor="#06B6D4" />
                  </linearGradient>
                </defs>
                {/* Sleek outline */}
                <path d="M 60 145 C 100 145, 140 143, 180 140 C 220 105, 270 75, 340 75 C 420 75, 460 115, 500 130 C 520 135, 540 140, 560 145" stroke="url(#auroraGrad)" strokeWidth="3" strokeLinecap="round" fill="none" className="scan-pulse-line" />
                <path d="M 60 145 C 40 145, 30 135, 25 130 C 22 125, 35 115, 55 115 C 75 115, 95 117, 115 120 C 130 100, 155 85, 190 80 C 220 75, 255 75, 290 75" stroke="url(#auroraGrad)" strokeWidth="1.5" strokeLinecap="round" fill="none" />
                <path d="M 115 120 C 180 120, 340 120, 460 125" stroke="url(#auroraGrad)" strokeWidth="1.5" strokeLinecap="round" fill="none" />
                
                {/* Scanning sweep highlight indicator */}
                <circle cx={60 + (scanProgress * 5)} cy="120" r="8" fill="var(--accent-secondary)" style={{ filter: 'drop-shadow(0 0 8px var(--accent-secondary))' }} />
              </svg>
              
              <div className="circular-progress-hud">
                <span className="progress-number">{scanProgress}%</span>
              </div>
              
              <h3>Scanning Vehicle DNA</h3>
              <p>Querying RTO database core, establishing security handshakes, and compiling logs.</p>

              <div className="horizontal-stepper">
                <div className={`horiz-step ${scanStep >= 0 ? (scanStep > 0 ? 'completed' : 'active') : ''}`}>
                  <div className="horiz-step-line"></div>
                  <span>Validation</span>
                </div>
                <div className={`horiz-step ${scanStep >= 1 ? (scanStep > 1 ? 'completed' : 'active') : ''}`}>
                  <div className="horiz-step-line"></div>
                  <span>Gateway Routing</span>
                </div>
                <div className={`horiz-step ${scanStep >= 2 ? (scanStep > 2 ? 'completed' : 'active') : ''}`}>
                  <div className="horiz-step-line"></div>
                  <span>Specs Decode</span>
                </div>
                <div className={`horiz-step ${scanStep >= 3 ? (scanStep > 3 ? 'completed' : 'active') : ''}`}>
                  <div className="horiz-step-line"></div>
                  <span>Mobile Mapping</span>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Results Glassmorphic Dossier Dashboard */}
        {results && (
          <section className="results-view-layout">
            
            {/* Action Bar */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <button onClick={() => { setResults(null); setPlateVal(''); }} className="secondary-btn" style={{ borderRadius: '24px' }}>
                ← BACK TO SCAN
              </button>
              
              <span className="badge-pill" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
                Database Registry Record Verified
              </span>
            </div>

            {/* Grid Widgets Layout */}
            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1.8fr', gap: '28px' }}>
              
              {/* LEFT COLUMN: Summary Plate & Validity Timelines */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
                
                {/* Holographic Plate Summary Widget */}
                <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span className="widget-label">License Plate ID</span>
                    <span className={`badge-pill`} style={{ color: results.rcStatus === 'ACTIVE' ? 'var(--text-green)' : 'var(--text-red)' }}>
                      {results.rcStatus}
                    </span>
                  </div>
                  <h2 style={{ fontSize: '32px', letterSpacing: '-0.5px', fontFamily: 'var(--font-heading)' }}>{results.registrationNumber}</h2>
                  <p style={{ color: 'var(--text-muted)', fontSize: '14px', lineHeight: '1.4' }}>{results.vehicleMakerModel}</p>
                </div>

                {/* Timelines widget */}
                <div className="glass-panel">
                  <h3 className="panel-title">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                    Legal & Expiries
                  </h3>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                    <div>
                      <div className="widget-value-row">
                        <span className="widget-label">Insurance Expire Date</span>
                        <span className="widget-value highlight-violet" style={{ fontSize: '13px' }}>{results.insuranceExpiry}</span>
                      </div>
                      <div className="expiry-indicator-bar">
                        <div className="expiry-indicator-fill"></div>
                      </div>
                    </div>
                    <div>
                      <div className="widget-value-row">
                        <span className="widget-label">PUC Validity Limit</span>
                        <span className="widget-value highlight-cyan" style={{ fontSize: '13px' }}>{results.pucExpiry}</span>
                      </div>
                      <div className="expiry-indicator-bar">
                        <div className="expiry-indicator-fill" style={{ background: 'var(--accent-gradient)' }}></div>
                      </div>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--border-glass)', paddingTop: '12px' }}>
                      <span className="widget-label">Financing Status</span>
                      <span className="widget-value" style={{ fontSize: '13px' }}>{results.financerName}</span>
                    </div>
                  </div>
                </div>

              </div>

              {/* RIGHT COLUMN: Owner Dossier & Tech Specs */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
                
                {/* Owner Identity Dossier */}
                <div className="glass-panel">
                  <h3 className="panel-title">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                    Owner Identity Specs
                  </h3>
                  
                  <div className="specs-widgets-grid">
                    <div className="widget-card">
                      <span className="widget-label">Registered Owner</span>
                      <div className="widget-value-row">
                        <span className="widget-value highlight-violet">{results.ownerName}</span>
                        <button onClick={() => copyToClipboard(results.ownerName)} className="copy-btn-minimal" aria-label="Copy Owner"><svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg></button>
                      </div>
                    </div>
                    <div className="widget-card">
                      <span className="widget-label">Father / Husband</span>
                      <div className="widget-value-row">
                        <span className="widget-value" style={{ fontSize: '14px' }}>{results.fatherName}</span>
                      </div>
                    </div>
                    <div className="widget-card">
                      <span className="widget-label">Unmasked Mobile</span>
                      <div className="widget-value-row">
                        <span className="widget-value highlight-green">{results.mobileNumber}</span>
                        <button onClick={() => copyToClipboard(results.mobileNumber)} className="copy-btn-minimal" aria-label="Copy Mobile"><svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg></button>
                      </div>
                    </div>
                    
                    <div className="widget-card" style={{ gridColumn: 'span 3' }}>
                      <span className="widget-label">Primary Registration Address</span>
                      <div className="widget-value-row">
                        <span className="widget-value" style={{ fontSize: '13px', fontWeight: 600, lineHeight: '1.4' }}>{results.ownerAddress}</span>
                        <button onClick={() => copyToClipboard(results.ownerAddress)} className="copy-btn-minimal" aria-label="Copy Address"><svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg></button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Technical Specifications */}
                <div className="glass-panel">
                  <h3 className="panel-title">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
                    Technical Specifications
                  </h3>
                  
                  <div className="specs-widgets-grid">
                    <div className="widget-card">
                      <span className="widget-label">Cubic Capacity</span>
                      <div className="widget-value-row">
                        <span className="widget-value">{results.cubicCapacity} CC</span>
                      </div>
                    </div>
                    <div className="widget-card">
                      <span className="widget-label">Seating Limit</span>
                      <div className="widget-value-row">
                        <span className="widget-value">{results.seatCapacity} SEATS</span>
                      </div>
                    </div>
                    <div className="widget-card">
                      <span className="widget-label">Fuel Classification</span>
                      <div className="widget-value-row">
                        <span className="widget-value highlight-cyan" style={{ fontSize: '14px' }}>{results.fuelType}</span>
                      </div>
                    </div>
                    
                    <div className="widget-card" style={{ gridColumn: 'span 3' }}>
                      <span className="widget-label">Chassis VIN Identification</span>
                      <div className="widget-value-row">
                        <span className="widget-value font-mono" style={{ fontSize: '13px' }}>{results.chassisNumber}</span>
                        <button onClick={() => copyToClipboard(results.chassisNumber)} className="copy-btn-minimal" aria-label="Copy Chassis"><svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg></button>
                      </div>
                    </div>
                    <div className="widget-card" style={{ gridColumn: 'span 3' }}>
                      <span className="widget-label">Engine Identifier Code</span>
                      <div className="widget-value-row">
                        <span className="widget-value font-mono" style={{ fontSize: '13px' }}>{results.engineNumber}</span>
                        <button onClick={() => copyToClipboard(results.engineNumber)} className="copy-btn-minimal" aria-label="Copy Engine"><svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg></button>
                      </div>
                    </div>
                    
                    <div className="widget-card">
                      <span className="widget-label">Registration Date</span>
                      <span className="widget-value" style={{ fontSize: '14px', marginTop: '4px' }}>{results.registrationDate}</span>
                    </div>
                    <div className="widget-card">
                      <span className="widget-label">Vehicle Life Age</span>
                      <span className="widget-value highlight-violet" style={{ fontSize: '14px', marginTop: '4px' }}>{results.vehicleAge}</span>
                    </div>
                    <div className="widget-card">
                      <span className="widget-label">RTO Authority Location</span>
                      <span className="widget-value" style={{ fontSize: '11px', marginTop: '4px', lineHeight: '1.3' }}>{results.rtoLocation}</span>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          </section>
        )}
      </main>

      {/* Clipboard Toast */}
      <div id="toast" className={`toast-notification ${showToast ? 'show' : ''}`}>{toastMsg}</div>
    </div>
  );
}

export default App;
