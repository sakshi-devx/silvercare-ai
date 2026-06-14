
/**
 * SILVERCARE AI - CENTRAL DATA STATE ENGINE ARCHITECTURE (LOCALSTORAGE POWERED)
 */
const INITIAL_SYSTEM_STATE = {
  sessionRole: "guest", 
  user: {
    name: "Raj Kumar",
    dob: "1959-08-15",
    age: 67,
    gender: "Male",
    phone: "+91 98765 43210",
    email: "raj.kumar@gmail.com",
    address: "Flat 402, Green Meadows, Sector 15, Pune, Maharashtra",
    emergencyContactName: "Priya Rajan",
    emergencyContactPhone: "+1 (416) 555-0192",
    emergencyContactEmail: "priya.rajan@utoronto.ca",
    emergencyContactAddress: "142 Bloor St W, Toronto, ON M5S 1M4, Canada",
    role: "Senior Citizen",
    dashboardType: "Senior Citizen Dashboard",
    menopauseStatus: "N/A",
    lastPeriodDate: "2026-05-28",
    conceptionTracking: false
  },
  vitals: {
    bloodPressure: "122/78",
    bloodSugar: "98 mg/dL",
    heartRate: "72",
    weight: "74 kg",
    sleepDuration: "7h 20m",
    sleepTimeline: "10:45 PM – 6:05 AM",
    dailyWellness: "Feeling Good and Healthy"
  },
  medications: [
    { id: 1, name: "Metformin", dose: "500mg", time: "8 AM", taken: true },
    { id: 2, name: "Lisinopril", dose: "10mg", time: "2 PM", taken: false },
    { id: 3, name: "Aspirin", dose: "75mg", time: "8 PM", taken: false }
  ],
  chatLogs: [
    { sender: "ai", text: "Hello! I am your SilverCare AI Companion. You can type or use Voice Commands to ask me about your prescriptions, symptoms, exercises, or overall wellness." }
  ],
  symptomsHistory: [],
  wellnessCheck: {
    currentStatus: "Good",
    stressLevel: "Moderate",
    activityText: "Chair yoga · 20 min walk",
    nutritionText: "Personalised meal plan followed",
    logs: []
  },
  systemSosLogs: [
    { id: 101, timestamp: "2026-06-12 08:24 AM", patient: "Raj Kumar", triage: "Resolved" }
  ]
};

let AppState = {};

function initGlobalStatePipeline() {
  const localData = localStorage.getItem("SILVERCARE_STATE_2026");
  if (localData) {
    try {
      AppState = JSON.parse(localData);
      if (!AppState.systemSosLogs) { AppState.systemSosLogs = [...INITIAL_SYSTEM_STATE.systemSosLogs]; }
      if (!AppState.sessionRole) { AppState.sessionRole = "guest"; }
      if (!AppState.user.dob) AppState.user.dob = "1959-08-15";
      if (!AppState.user.email) AppState.user.email = "raj.kumar@gmail.com";
      if (!AppState.user.address) AppState.user.address = "Flat 402, Green Meadows, Sector 15, Pune, Maharashtra";
      if (!AppState.user.emergencyContactName) AppState.user.emergencyContactName = "Priya Rajan";
      if (!AppState.user.emergencyContactPhone) AppState.user.emergencyContactPhone = "+1 (416) 555-0192";
      if (!AppState.user.emergencyContactEmail) AppState.user.emergencyContactEmail = "priya.rajan@utoronto.ca";
      if (!AppState.user.emergencyContactAddress) AppState.user.emergencyContactAddress = "142 Bloor St W, Toronto, ON M5S 1M4, Canada";
      if (!AppState.user.lastPeriodDate) AppState.user.lastPeriodDate = "2026-05-28";
      if (AppState.user.conceptionTracking === undefined) AppState.user.conceptionTracking = false;
    } catch (e) {
      AppState = { ...INITIAL_SYSTEM_STATE };
    }
  } else {
    AppState = { ...INITIAL_SYSTEM_STATE };
    saveStateToLocalPipeline();
  }
  syncStateToUIRenderPipeline();
}

function saveStateToLocalPipeline() {
  localStorage.setItem("SILVERCARE_STATE_2026", JSON.stringify(AppState));
  syncStateToUIRenderPipeline();
}

function calculateAgeFromDobString(dobValue) {
  if (!dobValue) return 0;
  const birthDate = new Date(dobValue);
  const targetDate = new Date("2026-06-13"); 
  let computedAge = targetDate.getFullYear() - birthDate.getFullYear();
  const monthDiff = targetDate.getMonth() - birthDate.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && targetDate.getDate() < birthDate.getDate())) {
    computedAge--;
  }
  return computedAge;
}

/**
 * UTILITY CALENDAR DATE PROJECTION PIPELINE
 */
function updateGraphTimelineDates(baseDateString) {
  const day1Label = document.getElementById("graphDateDay1");
  const day10Label = document.getElementById("graphDateDay10");
  const day14Label = document.getElementById("graphDateDay14");
  const day28Label = document.getElementById("graphDateDay28");

  if (!day1Label || !baseDateString) return;

  const dateObject = new Date(baseDateString);
  if (isNaN(dateObject.getTime())) return;

  const formatDateHelper = (offsetDays) => {
    const projectedDate = new Date(dateObject);
    projectedDate.setDate(dateObject.getDate() + offsetDays);
    return projectedDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  day1Label.innerText = formatDateHelper(0);
  day10Label.innerText = formatDateHelper(9);
  day14Label.innerText = formatDateHelper(13);
  day28Label.innerText = formatDateHelper(27);
}

function syncStateToUIRenderPipeline() {
  if (!AppState.user) return;
  
  // Header Link Update text context
  const navBadge = document.getElementById("navUserBadge");
  if (navBadge) {
    if (AppState.sessionRole === "admin") {
      navBadge.innerText = "Console: Admin Node";
    } else if (AppState.sessionRole === "patient") {
      navBadge.innerText = `Account: ${AppState.user.name}`;
    } else {
      navBadge.innerText = "Sign In / Register";
    }
  }

  // Dashboard Interface Dynamic Sync Injection
  document.getElementById("heroGreetingName").innerText = `Good morning, ${AppState.user.name.split(' ')[0]}! 👋`;
  document.getElementById("heroBP").innerText = AppState.vitals.bloodPressure || "--";
  document.getElementById("heroBS").innerText = AppState.vitals.bloodSugar || "--";
  document.getElementById("heroSleep").innerText = AppState.vitals.sleepDuration || "--";
  document.getElementById("heroHR").innerText = AppState.vitals.heartRate || "--";
  document.getElementById("wellName").innerText = `${AppState.user.name.split(' ')[0]}, ${AppState.user.age}`;
  document.getElementById("wellSleepSub").innerText = `${AppState.vitals.sleepDuration} · ${AppState.vitals.sleepTimeline}`;
  document.getElementById("wellStressBadge").innerText = AppState.wellnessCheck.stressLevel || "Normal";

  // Pill Management Box Hero Sync
  const medContainer = document.getElementById("heroMedContainer");
  if (medContainer) {
    medContainer.innerHTML = "";
    AppState.medications.slice(0, 3).forEach((m, index) => {
      const colors = ["#6BAF8D", "#3B82C4", "#E8725A"];
      const dotColor = colors[index % colors.length];
      const div = document.createElement("div");
      div.className = "med-pill";
      div.innerHTML = `<span class="med-dot" style="background:${dotColor}"></span> ${m.name} — ${m.time} ${m.taken ? '✓' : ''}`;
      medContainer.appendChild(div);
    });
  }

  // Update System Session Status Sub-Nav Context Row
  const sessionRoleBar = document.getElementById("systemSessionBar");
  const sessionRoleText = document.getElementById("currentActiveSessionRole");
  const sessionActionWrapper = document.getElementById("sessionActionWrapper");
  const inlineMenstrualPanel = document.getElementById("integratedMenstrualWorkspacePanel");

  // Reset conditional view states cleanly
  inlineMenstrualPanel.style.display = "none";

  if (AppState.sessionRole === "admin") {
    sessionRoleBar.className = "status-role-bar admin-theme";
    sessionRoleText.innerText = "System Administrator (Master Core Terminal Access Mode Active)";
    sessionActionWrapper.style.display = "block";
  } else if (AppState.sessionRole === "patient") {
    sessionRoleBar.className = "status-role-bar";
    const modeLabel = AppState.user.age >= 60 ? "Senior Citizen Portal Mode Enabled" : "Standard Dashboard Mode Enabled";
    sessionRoleText.innerText = `Verified Patient Stream Node: ${AppState.user.name} (Age: ${AppState.user.age}) — [${modeLabel}]`;
    sessionActionWrapper.style.display = "block";

    // Direct Embedded Core Rule Check Injection
    if (AppState.user.gender === "Female" && AppState.user.age > 10 && AppState.user.age < 54) {
      inlineMenstrualPanel.style.display = "block";
      
      const currentPeriodDateValue = AppState.user.lastPeriodDate || "2026-05-28";
      document.getElementById("inlineMensLastPeriodDateInp").value = currentPeriodDateValue;
      document.getElementById("inlineMensConceptionToggleInp").checked = AppState.user.conceptionTracking;
      
      // Calculate and push dynamic date strings onto coordinates label tags
      updateGraphTimelineDates(currentPeriodDateValue);
    }
  } else {
    sessionRoleBar.className = "status-role-bar";
    sessionRoleText.innerText = "Guest (Simulation Preview Mode Mode)";
    sessionActionWrapper.style.display = "none";
  }
}

/**
 * AUTHENTICATION ACCESS CONTROLLER FLOW REMUTATORS
 */
function switchAuthGatewayTab(targetRole) {
  const patientBtn = document.getElementById("tabBtnPatient");
  const adminBtn = document.getElementById("tabBtnAdmin");
  const patientForm = document.getElementById("formAreaPatient");
  const adminForm = document.getElementById("formAreaAdmin");

  if (targetRole === 'admin') {
    adminBtn.classList.add("active");
    patientBtn.classList.remove("active");
    adminForm.style.display = "block";
    patientForm.style.display = "none";
  } else {
    patientBtn.classList.add("active");
    adminBtn.classList.remove("active");
    patientForm.style.display = "block";
    adminForm.style.display = "none";
  }
}

function handleAuthSessionLogin(event, selectedRoleType) {
  event.preventDefault();
  
  if (selectedRoleType === 'admin') {
    const rawIdInput = document.getElementById("adminTargetId").value.trim();
    const rawPasswordInput = document.getElementById("adminCipherKey").value.trim();
    if (rawIdInput === 'admin' && rawPasswordInput === 'admin123') {
      AppState.sessionRole = "admin";
      saveStateToLocalPipeline();
      closeAppModal();
      alert("Administrator Root Identity Access Key Verified Successfully.");
      openAppModal('adminDashboardTerminal');
    } else {
      alert("Error: Invalid System Administrator Identification Token or Secret Configuration Parameters.");
    }
  } else {
    // Extract and commit all 10 requested physical profiling metrics
    AppState.user.name = document.getElementById("regName").value.trim();
    AppState.user.dob = document.getElementById("regDob").value;
    AppState.user.gender = document.getElementById("regGender").value;
    AppState.user.phone = document.getElementById("regPhone").value.trim();
    AppState.user.email = document.getElementById("regEmail").value.trim();
    AppState.user.address = document.getElementById("regAddress").value.trim();
    
    AppState.user.emergencyContactName = document.getElementById("regEmergName").value.trim();
    AppState.user.emergencyContactPhone = document.getElementById("regEmergPhone").value.trim();
    AppState.user.emergencyContactEmail = document.getElementById("regEmergEmail").value.trim();
    AppState.user.emergencyContactAddress = document.getElementById("regEmergAddress").value.trim();

    // Compute systemic profile logic thresholds
    AppState.user.age = calculateAgeFromDobString(AppState.user.dob);
    
    if (AppState.user.age >= 60) {
      AppState.user.dashboardType = "Senior Citizen Dashboard";
      AppState.user.role = "Senior Citizen";
    } else {
      AppState.user.dashboardType = "Standard Dashboard";
      AppState.user.role = "Standard Patient";
    }
    
    if (AppState.user.gender === "Female" && AppState.user.age >= 45 && AppState.user.age <= 60) {
      AppState.user.menopauseStatus = document.getElementById("regMenopause").value;
    } else {
      AppState.menopauseStatus = "N/A";
    }

    AppState.sessionRole = "patient";
    saveStateToLocalPipeline();
    closeAppModal();
    
    let portalAlertMsg = `Successfully Authenticated Patient Profile Link Context to: [ ${AppState.user.name} ] (Age: ${AppState.user.age}).\n`;
    if (AppState.user.age >= 60) {
      portalAlertMsg += "✓ Age threshold condition matched (Age >= 60). Routing layout engine directly into the Senior Citizen Portal Frame.";
    } else {
      portalAlertMsg += "Routing layout parameters inside Standard Patient Dashboard framework.";
      if (AppState.user.gender === "Female" && AppState.user.age > 10 && AppState.user.age < 54) {
        portalAlertMsg += "\n\n🌸 Note: Conditional requirement verified! An integrated Cycle Station card has been populated directly on your feature dashboard section below.";
      }
    }
    alert(portalAlertMsg);
  }
}

function terminateSessionOverridePipeline() {
  AppState.sessionRole = "guest";
  saveStateToLocalPipeline();
  alert("Session Tokens Revoked. Redirecting application node stack back to default sandbox guest profile context.");
}

/**
 * EMBEDDED DASHBOARD MENSTRUAL INTERACTIVE CONTROL FORM MUTATOR
 */
function handleInlineMenstrualStateSave(event) {
  event.preventDefault();
  AppState.user.lastPeriodDate = document.getElementById("inlineMensLastPeriodDateInp").value;
  AppState.user.conceptionTracking = document.getElementById("inlineMensConceptionToggleInp").checked;
  saveStateToLocalPipeline();
  alert("🌸 Embedded tracking station logs successfully synchronized inside local state database.");
}

/**
 * INTERACTIVE MAP PIPELINE CONTROLLERS
 */
const GEOGRAPHICAL_FACILITIES_DATABASE = [
  { id: 'h1', type: 'hospital', name: 'City Central General Hospital', dist: '0.8 km', eta: '4 mins', top: '25%', left: '60%' },
  { id: 'h2', type: 'hospital', name: 'Metro Emergency Health Trauma Center', dist: '1.4 km', eta: '7 mins', top: '65%', left: '20%' },
  { id: 'p1', type: 'pharmacy', name: 'Apollo Wellness Pharmacy Hub', dist: '0.3 km', eta: '2 mins', top: '35%', left: '35%' },
  { id: 'p2', type: 'pharmacy', name: 'MedPlus 24/7 Senior Care Dispensary', dist: '0.9 km', eta: '5 mins', top: '75%', left: '70%' }
];

function generateDynamicMapLayer(filterQuery = "") {
  const mapContainer = document.getElementById("liveAppMapRenderView");
  if (!mapContainer) return;
  
  // Clear previous markers safely
  const standardPins = mapContainer.querySelectorAll(".map-marker-pin");
  standardPins.forEach(pin => pin.remove());
  
  const cleanFilter = filterQuery.toLowerCase().trim();
  let matchesFound = 0;

  GEOGRAPHICAL_FACILITIES_DATABASE.forEach(fac => {
    const queryMatch = fac.name.toLowerCase().includes(cleanFilter) || fac.type.toLowerCase().includes(cleanFilter);
    if (cleanFilter && !queryMatch) return;

    matchesFound++;
    const pinNode = document.createElement("div");
    pinNode.className = "map-marker-pin";
    pinNode.style.top = fac.top;
    pinNode.style.left = fac.left;
    
    const pinColor = fac.type === "hospital" ? "var(--coral)" : "var(--sky)";
    const pinEmoji = fac.type === "hospital" ? "🏥" : "💊";

    pinNode.innerHTML = `
      <div class="pin-bubble">${fac.name} (${fac.dist})</div>
      <div class="pin-dot" style="background: ${pinColor};"></div>
    `;

    pinNode.onclick = () => {
      alert(`Routing calculated to ${fac.name}.\nDistance Parameters: ${fac.dist} | Estimated arrival time window: ${fac.eta}.`);
      drawRouteLineCoordinates('50%', '50%', fac.top, fac.left);
    };

    mapContainer.appendChild(pinNode);
  });

  const rosterWrapper = document.getElementById("liveMapResultsList");
  if (rosterWrapper) {
    if (matchesFound === 0) {
      rosterWrapper.innerHTML = `<div style="font-size:13px; color:var(--coral); padding:4px 0;">No diagnostic health stations match that filter parameter string.</div>`;
    } else {
      rosterWrapper.innerHTML = "";
    }
  }
}

function drawRouteLineCoordinates(x1, y1, x2, y2) {
  const poly = document.getElementById("liveMapDynamicRoutePath");
  if (!poly) return;
  
  // Transform percentage coordinates directly into real vector mappings
  const rawX1 = (parseFloat(x1) / 100) * 584;
  const rawY1 = (parseFloat(y1) / 100) * 280;
  const rawX2 = (parseFloat(x2) / 100) * 584;
  const rawY2 = (parseFloat(y2) / 100) * 280;

  poly.setAttribute("points", `${rawX1},${rawY1} ${rawX1 + (rawX2-rawX1)*0.4},${rawY1 + (rawY2-rawY1)*0.1} ${rawX2},${rawY2}`);
  poly.style.stroke = "var(--navy)";
}

function triggerCareMapImmediateRoute(facilityType) {
  const match = GEOGRAPHICAL_FACILITIES_DATABASE.find(f => f.type === facilityType);
  if (match) {
    alert(`Auto-routing to closest entry matching [${facilityType}]: ${match.name} (${match.dist})`);
    drawRouteLineCoordinates('50%', '50%', match.top, match.left);
  }
}

/**
 * MODAL ROUTER ENGINE & INTERACTIVE RENDER INTERFACES
 */
window.openAppModal = function(targetView) {
  const overlay = document.getElementById("systemAppOverlay");
  const title = document.getElementById("systemOverlayTitle");
  const body = document.getElementById("systemOverlayBody");
  
  body.innerHTML = "";
  overlay.style.display = "flex";

  // Dynamic router interception rules for specific customized features
  const pipelineInterceptors = {
    symptomGuidance: '<h3>Symptom Guidance</h3><p style="font-size:14px; margin-bottom:10px; color:var(--text-muted);">Enter structural body symptoms to receive clinical context alerts and guidance parameters.</p><input class="form-input" placeholder="e.g., Fever, cough, fatigue"><button class="btn-primary" style="margin-top:15px; width:100%; justify-content:center;" onclick="alert(\'Symptom telemetry array matched and parsed. Routing specialist links.\')">Evaluate Symptoms</button>',
    chronicMonitor: '<h3>Chronic Condition Monitor</h3><p style="font-size:14px; color:var(--text-muted); margin-bottom:12px;">Unified interface tracking diabetes metrics, hypertension values, and long-term diagnostic tracking indexes.</p><div class="list-item-card"><div><strong>Glucose Sensor stream:</strong> Stable baseline</div><span class="wm-status status-good">Good</span></div><div class="list-item-card"><div><strong>Systolic/Diastolic Array:</strong> Controlled boundaries</div><span class="wm-status status-good">Good</span></div>',
    familyAlertCenter: '<h3>Family Alert Center</h3><p style="font-size:14px; color:var(--text-muted); margin-bottom:12px;">Alert history records broadcasted to synchronized mobile devices and remote family accounts.</p><div style="background:var(--warm-white); padding:16px; border:1px solid var(--border); border-radius:8px; font-size:14px; text-align:center; color:var(--text-muted);">No urgent alerts currently active. System metrics are running green.</div>'
  };

  if (pipelineInterceptors[targetView]) {
    title.innerText = targetView.replace(/([A-Z])/g, ' $1');
    body.innerHTML = pipelineInterceptors[targetView];
    return;
  }

  switch (targetView) {
    case "systemLoginGateway":
      title.innerText = "SilverCare Access Control Gateway";
      body.innerHTML = `
        <div class="auth-tabs">
          <button class="auth-tab-btn active" id="tabBtnPatient" onclick="switchAuthGatewayTab('patient')">Patient Portal Sign-In</button>
          <button class="auth-tab-btn" id="tabBtnAdmin" onclick="switchAuthGatewayTab('admin')">Admin Terminal Console</button>
        </div>

        <div id="formAreaPatient" style="display: block;">
          <form id="patientAuthSystemForm" onsubmit="handleAuthSessionLogin(event, 'patient')">
            <div style="background: var(--sky-light); padding: 12px 14px; border-radius: var(--radius-sm); font-size: 13px; color: var(--sky-dark); margin-bottom: 20px; font-weight: 500;">
              📝 Provide the active identity mapping records below. If your calculated logical age index is greater than or equal to 60, the portal forces Senior Citizen Mode parameters.
            </div>
            
            <h4 style="margin-bottom:10px; color:var(--navy); border-bottom:1px solid var(--border); padding-bottom:4px; font-size:15px;">1. Patient Demographics Metadata</h4>
            <div class="form-group">
              <label class="form-input-label form-label">Full Name</label>
              <input type="text" class="form-input" id="regName" value="${AppState.user.name}" required />
            </div>
            <div class="form-row">
              <div class="form-group">
                <label class="form-label">Date of Birth (DOB)</label>
                <input type="date" class="form-input" id="regDob" value="${AppState.user.dob}" required onchange="evaluateAgeClassificationFromDob(this.value)" />
              </div>
              <div class="form-group">
                <label class="form-label">Sex / Biological Orientation</label>
                <select class="form-select" id="regGender" onchange="evaluateGenderOptionsFromReg(this.value)">
                  <option value="Male" ${AppState.user.gender==='Male'?'selected':''}>Male</option>
                  <option value="Female" ${AppState.user.gender==='Female'?'selected':''}>Female</option>
                  <option value="Other" ${AppState.user.gender==='Other'?'selected':''}>Other</option>
                </select>
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label class="form-label">Contact Phone Number</label>
                <input type="text" class="form-input" id="regPhone" value="${AppState.user.phone}" required />
              </div>
              <div class="form-group">
                <label class="form-label">Email Address Address</label>
                <input type="email" class="form-input" id="regEmail" value="${AppState.user.email}" required />
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">Residential Address Location Mapping</label>
              <input type="text" class="form-input" id="regAddress" value="${AppState.user.address}" required />
            </div>

            <h4 style="margin-top:20px; margin-bottom:10px; color:var(--navy); border-bottom:1px solid var(--border); padding-bottom:4px; font-size:15px;">2. Emergency Alert Metrics Setup</h4>
            <div class="form-row">
              <div class="form-group">
                <label class="form-label">Emergency Contact Name</label>
                <input type="text" class="form-input" id="regEmergName" value="${AppState.user.emergencyContactName}" required />
              </div>
              <div class="form-group">
                <label class="form-label">Emergency Phone Number</label>
                <input type="text" class="form-input" id="regEmergPhone" value="${AppState.user.emergencyContactPhone}" required />
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label class="form-label">Emergency Contact Email</label>
                <input type="email" class="form-input" id="regEmergEmail" value="${AppState.user.emergencyContactEmail}" required />
              </div>
              <div class="form-group">
                <label class="form-label">Emergency Contact Address</label>
                <input type="text" class="form-input" id="regEmergAddress" value="${AppState.user.emergencyContactAddress}" required />
              </div>
            </div>
            
            <div id="ageClassificationNotice" style="margin-top:10px; margin-bottom:15px; font-weight:700; color:var(--coral); font-size:14px;">
              System Target Framework: ${AppState.user.dashboardType} (Evaluated Age: ${AppState.user.age})
            </div>

            <div id="womenHealthModule" style="display: ${ (AppState.user.gender === 'Female' && AppState.user.age >= 45 && AppState.user.age <= 60) ? 'block' : 'none' }; background: var(--coral-light); padding:16px; border-radius:var(--radius-sm); margin-bottom:20px;">
              <label class="form-label" style="color:var(--navy);">Women's Health Module: Have you experienced menopause?</label>
              <select class="form-select" id="regMenopause">
                <option value="No" ${AppState.user.menopauseStatus==='No'?'selected':''}>No</option>
                <option value="Yes" ${AppState.user.menopauseStatus==='Yes'?'selected':''}>Yes</option>
                <option value="Currently Transitioning (Perimenopause)" ${AppState.user.menopauseStatus==='Currently Transitioning (Perimenopause)'?'selected':''}>Currently Transitioning (Perimenopause)</option>
                <option value="Not Sure" ${AppState.user.menopauseStatus==='Not Sure'?'selected':''}>Not Sure</option>
              </select>
            </div>

            <button type="submit" class="btn-primary" style="width:100%; justify-content:center;">Mount Account Profile Workspace Context</button>
          </form>
        </div>

        <div id="formAreaAdmin" style="display: none;">
          <form id="adminAuthSystemForm" onsubmit="handleAuthSessionLogin(event, 'admin')">
            <p style="font-size:14px; color:var(--text-muted); margin-bottom:15px; border-left:3px solid var(--coral); padding-left:10px;">Root operational override pipeline terminal. (Simulation Tokens: <strong>admin</strong> / <strong>admin123</strong>)</p>
            <div class="form-group">
              <label class="form-label">Administrative Serial Code Token</label>
              <input type="text" class="form-input" id="adminTargetId" placeholder="admin" required />
            </div>
            <div class="form-group">
              <label class="form-label">Secret Cipher Security Key</label>
              <input type="password" class="form-input" id="adminCipherKey" placeholder="admin123" required />
            </div>
            <button type="submit" class="btn-primary" style="width:100%; justify-content:center; background:#512DA8;">Verify Administration Token Authorization</button>
          </form>
        </div>
      `;
      break;

    case "adminDashboardTerminal":
      title.innerText = "Admin System Analytics Override Control Engine";
      let tableRowLogs = "";
      AppState.systemSosLogs.forEach(log => {
        tableRowLogs += `
          <tr>
            <td style="padding:10px; border-bottom:1px solid var(--border); font-family:monospace; font-size:13px;">#${log.id}</td>
            <td style="padding:10px; border-bottom:1px solid var(--border); font-size:14px;">${log.timestamp}</td>
            <td style="padding:10px; border-bottom:1px solid var(--border); font-size:14px;"><strong>${log.patient}</strong></td>
            <td style="padding:10px; border-bottom:1px solid var(--border);"><span class="badge-p success">${log.triage}</span></td>
          </tr>
        `;
      });

      body.innerHTML = `
        <div style="background:var(--sky-light); border:1px solid rgba(59,130,196,0.3); padding:16px; border-radius:var(--radius-sm); margin-bottom:20px;">
          <h4 style="color:var(--sky-dark); margin-bottom:4px;">Master Clinical Telemetry System Roster Profile</h4>
          <p style="font-size:13px; color:var(--navy);">Global profile database status: 1 Profile Active Node within this sandbox storage array index context.</p>
        </div>
        <div style="background:white; border:1px solid var(--border); padding:16px; border-radius:var(--radius-sm); margin-bottom:25px;">
          <h4 style="margin-bottom:10px;">Patient Core Record Attributes Mapping Vector</h4>
          <p style="font-size:14px; margin-bottom:4px;"><strong>Identifier Name Payload:</strong> ${AppState.user.name} (Sex: ${AppState.user.gender || 'Male'})</p>
          <p style="font-size:14px; margin-bottom:4px;"><strong>Patient Communication Contact:</strong> Phone: ${AppState.user.phone} | Email: ${AppState.user.email}</p>
          <p style="font-size:14px; margin-bottom:4px;"><strong>Residential Geographic Mapping:</strong> ${AppState.user.address}</p>
          <p style="font-size:14px; margin-bottom:4px;"><strong>Emergency Contact Node Schema:</strong> ${AppState.user.emergencyContactName} (${AppState.user.emergencyContactPhone})</p>
          <p style="font-size:14px; margin-bottom:12px;"><strong>Active Medications Counter:</strong> ${AppState.medications.length} Prescriptions Managed</p>
          <button class="btn-outline" style="padding:6px 14px; font-size:13px;" onclick="closeAppModal(); openAppModal('systemLoginGateway');">Override Configuration Account Properties</button>
        </div>
        
        <h4 style="margin-bottom:10px; font-family:'Playfair Display',serif;">System Incident Alert Logs History Index Array</h4>
        <table style="width:100%; border-collapse:collapse; background:white; border:1px solid var(--border); border-radius:8px; overflow:hidden;">
          <thead>
            <tr style="background:var(--cream); text-align:left; font-size:13px;">
              <th style="padding:10px;">ID</th>
              <th style="padding:10px;">Timestamp</th>
              <th style="padding:10px;">Patient Origin</th>
              <th style="padding:10px;">Status Context</th>
            </tr>
          </thead>
          <tbody>
            ${tableRowLogs}
          </tbody>
        </table>
      `;
      break;

    case "aiChatbot":
      title.innerText = "1 & 2. AI Health Chatbot & Voice Interface";
      body.innerHTML = `
        <p style="font-size:13px; color:var(--text-muted); margin-bottom:10px;">Simulated Voice Recognition Active. Click the microphone icon to execute pre-recorded elderly voice commands natively.</p>
        <div class="chat-container">
          <div class="chat-messages" id="modalChatLogs"></div>
          <div class="chat-input-area">
            <button class="chat-voice-btn" type="button" onclick="triggerSimulatedVoiceCommand()">🎙️</button>
            <input type="text" class="chat-input" id="chatInputField" placeholder="Type health questions or speak..." onkeydown="if(event.key==='Enter') sendChatMessagePipeline()" />
            <button class="chat-send-btn" onclick="sendChatMessagePipeline()">Send</button>
          </div>
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:8px;">
          <span style="font-size:12px; font-weight:600; color:var(--navy);">Elderly Voice Presets:</span>
          <button class="badge-p success" style="border:none; cursor:pointer;" onclick="executePresetVoiceCommand('Did I take my medicine today?')">"Did I take my medicine today?"</button>
          <button class="badge-p success" style="border:none; cursor:pointer;" onclick="executePresetVoiceCommand('Find nearby hospitals.')">"Find nearby hospitals."</button>
          <button class="badge-p success" style="border:none; cursor:pointer;" onclick="executePresetVoiceCommand('Explain my prescription.')">"Explain my prescription."</button>
        </div>
      `;
      renderModalChatLogs();
      break;

    case "medicineReminders":
      title.innerText = "3. Medicine Reminder System";
      body.innerHTML = `
        <div style="background:var(--warm-white); border:1px solid var(--border); padding:16px; border-radius:var(--radius-sm); margin-bottom:20px;">
          <h4 style="margin-bottom:10px;">Schedule New Prescription Medication</h4>
          <form id="medAddForm" onsubmit="handleMedicationAdd(event)" class="form-row">
            <input type="text" class="form-input" id="newMedName" placeholder="Medication Name (e.g., Metformin)" required />
            <input type="text" class="form-input" id="newMedTime" placeholder="Time Slot (e.g., 8 PM)" required />
            <button type="submit" class="btn-primary" style="padding:10px;">Add Schedule</button>
          </form>
        </div>
        <h4 style="margin-bottom:10px;">Active Prescriptions Configuration</h4>
        <div id="modalMedList"></div>
      `;
      renderModalMedicationEntries();
      break;

    case "familyDashboard":
      title.innerText = "4. Family Monitoring Dashboard";
      body.innerHTML = `
        <div style="background:var(--sky-light); padding:16px; border-radius:var(--radius-sm); margin-bottom:20px; border:1px solid rgba(59,130,196,0.2);">
          <h4 style="color:var(--sky-dark);">System Pipeline Node: Remote Family Monitoring Protocol Active</h4>
          <p style="font-size:13px; color:var(--navy);">Providing data payload mirror for verification family lines across global networks.</p>
        </div>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px; margin-bottom:20px;">
          <div style="background:white; padding:14px; border-radius:var(--radius-sm); border:1px solid var(--border);">
            <div style="font-size:12px; color:var(--text-muted);">Patient Scope</div>
            <div style="font-weight:700; font-size:16px;">${AppState.user.name} (Age ${AppState.user.age})</div>
          </div>
          <div style="background:white; padding:14px; border-radius:var(--radius-sm); border:1px solid var(--border);">
            <div style="font-size:12px; color:var(--text-muted);">Medication Adherence</div>
            <div style="font-weight:700; font-size:16px; color:#2d7a55;">
              ${AppState.medications.filter(m=>m.taken).length} / ${AppState.medications.length} Doses Logged
            </div>
          </div>
        </div>
        <h4 style="margin-bottom:10px;">Critical Metrics Telemetry Logs</h4>
        <table style="width:100%; border-collapse:collapse; font-size:14px; background:white; border-radius:var(--radius-sm); overflow:hidden; border:1px solid var(--border);">
          <tr style="background:var(--cream); text-align:left;">
            <th style="padding:10px;">Metric Matrix</th>
            <th style="padding:10px;">Value Captured</th>
          </tr>
          <tr><td style="padding:10px; border-bottom:1px solid var(--border);">Vitals: Blood Pressure</td><td style="padding:10px; border-bottom:1px solid var(--border); font-weight:700;">${AppState.vitals.bloodPressure}</td></tr>
          <tr><td style="padding:10px; border-bottom:1px solid var(--border);">Vitals: Blood Sugar</td><td style="padding:10px; border-bottom:1px solid var(--border); font-weight:700;">${AppState.vitals.bloodSugar}</td></tr>
          <tr><td style="padding:10px; border-bottom:1px solid var(--border);">Telemetry: Heart Rate</td><td style="padding:10px; border-bottom:1px solid var(--border); font-weight:700;">${AppState.vitals.heartRate} bpm</td></tr>
          <tr><td style="padding:10px; border-bottom:1px solid var(--border);">Sleep Engine Performance</td><td style="padding:10px; border-bottom:1px solid var(--border); font-weight:700;">${AppState.vitals.sleepDuration} (${AppState.vitals.sleepTimeline})</td></tr>
          <tr><td style="padding:10px;">Daily Wellness Check Status</td><td style="padding:10px; font-weight:700; color:#2d7a55;">${AppState.wellnessCheck.currentStatus}</td></tr>
        </table>
      `;
      break;

    case "emergencySos":
      title.innerText = "5. Emergency SOS Broadcast Matrix";
      body.innerHTML = `
        <div style="background:var(--coral-light); border:2px dashed var(--coral); padding:24px; border-radius:var(--radius); text-align:center; margin-bottom:20px;">
          <h2 style="color:#c44d34; margin-bottom:10px;">⚠️ CRISIS SOS BROADCAST INTERACTIVE SYSTEM</h2>
          <p style="font-size:15px; margin-bottom:16px;">Triggering this structural component simulates real-time situational tracking broadcast execution directly to designated emergency responder nodes.</p>
          <button type="button" class="sos-btn" style="width:100%; padding:16px; font-size:18px;" onclick="simulateSosTriggerDeployment()">ACTIVATE SOS BROADCAST TELEMETRY</button>
        </div>
        <div id="sosLogTerminal" style="background:var(--navy); color:#a6b7d1; font-family:monospace; padding:16px; border-radius:var(--radius-sm); font-size:12px; min-height:120px; text-align:left;">
          [SYSTEM NODE]: Standby... Press Activation Key above to simulate dispatch parameters.
        </div>
      `;
      break;

    case "healthPassport":
      title.innerText = "6. QR-Based Emergency Health Passport";
      const qrPayloadStr = encodeURIComponent(`NAME:${AppState.user.name}|AGE:${AppState.user.age}|BLOOD:O+|ALLERGIES:Penicillin|MEDS:Metformin,Lisinopril`);
      body.innerHTML = `
        <div style="text-align:center;">
          <p style="margin-bottom:20px; font-size:15px;">Scanning this secure architecture dynamic token code reveals your critical medical information instantaneously to clinical operators.</p>
          <div class="qr-box">
            <img src="https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${qrPayloadStr}" alt="Dynamic System Health QR Code Matrix" />
            <div style="margin-top:10px; font-family:monospace; font-size:12px; font-weight:700; color:var(--navy);">${AppState.user.name.toUpperCase()} - PASSPORT ACTIVE</div>
          </div>
          <div style="background:white; border:1px solid var(--border); border-radius:var(--radius-sm); padding:16px; text-align:left;">
            <h4 style="margin-bottom:10px; color:var(--sky-dark);">Encrypted Telemetry Payload Preview:</h4>
            <p style="font-size:14px; margin-bottom:4px;"><strong>Blood Classification Group:</strong> O-Positive (O+)</p>
            <p style="font-size:14px; margin-bottom:4px;"><strong>Severe Allergies:</strong> Penicillin Compounds, Sulfur Elements</p>
            <p style="font-size:14px; margin-bottom:4px;"><strong>Chronic Log Manifests:</strong> Type-2 Diabetes Mellitus, Essential Hypertension</p>
            <p style="font-size:14px;"><strong>Active Medications:</strong> ${AppState.medications.map(m=>m.name).join(', ')}</p>
          </div>
        </div>
      `;
      break;

    case "careMap":
      title.innerText = "9. Google Maps Live Care Locator Module";
      body.innerHTML = `
        <div style="margin-bottom: 12px;">
          <label class="form-label">Search Nearest Medical Care & Pharmacy Entities</label>
          <div style="display: flex; gap: 8px;">
            <input type="text" class="form-input" id="careMapSearchBarField" placeholder="Search 'hospital', 'pharmacy' or name..." oninput="generateDynamicMapLayer(this.value)" />
            <button class="chat-send-btn" onclick="generateDynamicMapLayer(document.getElementById('careMapSearchBarField').value)">Filter</button>
          </div>
          <div id="liveMapResultsList" style="margin-top:4px; font-weight:500;"></div>
        </div>

        <div class="interactive-map-frame" id="liveAppMapRenderView">
          <div class="map-grid-lines"></div>
          <div class="map-highway-layer"></div>
          
          <!-- Standard Center Location Reference Point (Home Patient Node Position) -->
          <div class="map-marker-pin" style="top: 50%; left: 50%;">
            <div class="pin-bubble" style="background: var(--sky-dark);">📍 You are Here (Home Position)</div>
            <div class="pin-dot" style="background: white; border-color: var(--sky-dark); width: 16px; height: 16px;"></div>
          </div>

          <svg class="route-poly-svg">
            <polyline id="liveMapDynamicRoutePath" points="" fill="none" stroke="transparent" stroke-width="3" />
          </svg>
        </div>

        <div style="margin-top:15px; display:flex; gap:10px;">
          <button class="btn-outline" style="flex:1; padding:10px; font-size:14px; justify-content:center;" onclick="triggerCareMapImmediateRoute('hospital')">🏥 Route to Closest ER Room</button>
          <button class="btn-outline" style="flex:1; padding:10px; font-size:14px; justify-content:center;" onclick="triggerCareMapImmediateRoute('pharmacy')">💊 Route to Nearest Pharmacy</button>
        </div>
      `;
      // Immediately run local initialization parameters
      generateDynamicMapLayer("");
      break;

    case "liveDashboard":
      title.innerText = "7. Live Health Telemetry Dashboard";
      body.innerHTML = `
        <form onsubmit="handleVitalsUpdateSubmit(event)">
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Blood Pressure (mmHg)</label>
              <input type="text" class="form-input" id="vitBP" value="${AppState.vitals.bloodPressure}" required />
            </div>
            <div class="form-group">
              <label class="form-label">Blood Sugar (mg/dL)</label>
              <input type="text" class="form-input" id="vitBS" value="${AppState.vitals.bloodSugar}" required />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Heart Rate (bpm)</label>
              <input type="text" class="form-input" id="vitHR" value="${AppState.vitals.heartRate}" required />
            </div>
            <div class="form-group">
              <label class="form-label">Body Weight</label>
              <input type="text" class="form-input" id="vitWG" value="${AppState.vitals.weight}" required />
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Daily Patient Wellness Self-Report Status Summary</label>
            <input type="text" class="form-input" id="vitWell" value="${AppState.vitals.dailyWellness}" required />
          </div>
          <button type="submit" class="btn-primary" style="width:100%; justify-content:center;">Commit Telemetry Updates to Database Pipeline</button>
        </form>
      `;
      break;

    case "sleepTracker":
      title.innerText = "10. Sleep Tracker Diagnostics";
      body.innerHTML = `
        <div style="background:var(--warm-white); border:1px solid var(--border); padding:20px; border-radius:var(--radius-sm); margin-bottom:20px; text-align:center;">
          <span style="font-size:48px;">🌙</span>
          <h3 style="margin-top:10px;">${AppState.vitals.sleepDuration} Logged Sleep Time</h3>
          <p style="font-size:13px; color:var(--text-muted);">${AppState.vitals.sleepTimeline}</p>
          <div style="margin-top:15px; display:inline-block; font-size:14px;" class="badge-p success">Sleep Quality Analysis Index: Optimal Core REM</div>
        </div>
        <h4>AI Sleep Optimization Assessment Protocols</h4>
        <p style="font-size:14px; margin-top:8px; line-height:1.6; color:var(--text-muted);">
          Your data stream shows stable deep sleep tracking intervals. To ensure this pattern continues, consider reducing fluid intake 2 hours before rest and matching your sleep cycle timing with standard circadian rhythms.
        </p>
      `;
      break;

    case "wellnessCheck":
      title.innerText = "11. Daily Wellness Check System Analysis";
      body.innerHTML = `
        <p style="font-size:14px; margin-bottom:15px;">The AI platform analyzes daily baseline parameters to track changes in mood or detect patterns of chronic fatigue or emotional distress.</p>
        <div style="background:white; border:1px solid var(--border); padding:16px; border-radius:var(--radius-sm); margin-bottom:20px;">
          <h4 style="margin-bottom:12px;">Active Assessment Vector Node: "How are you feeling today?"</h4>
          <div style="display:flex; flex-direction:column; gap:10px;">
            <button class="btn-outline" style="text-align:left; justify-content:flex-start;" onclick="submitWellnessCheckResponse('Energetic and happy', 'Normal')">😊 I feel clear, energetic, and happy today.</button>
            <button class="btn-outline" style="text-align:left; justify-content:flex-start;" onclick="submitWellnessCheckResponse('Tired or slightly lonely', 'Moderate')">😐 I feel somewhat fatigued or slightly lonely today.</button>
            <button class="btn-outline" style="text-align:left; justify-content:flex-start;" onclick="submitWellnessCheckResponse('High stress / physical pain', 'High Alert')">😟 I am experiencing high stress levels or physical pain today.</button>
          </div>
        </div>
        <div id="wellnessFeedbackResponse" style="font-size:14px; font-weight:600; color:var(--sky-dark);"></div>
      `;
      break;

    case "stressManagement":
      title.innerText = "12. Stress Management & Guided Meditation Engine";
      body.innerHTML = `
        <div style="text-align:center; padding:20px; background:white; border:1px solid var(--border); border-radius:var(--radius-sm);">
          <div id="breathingCircleVisual" style="width:100px; height:100px; border-radius:50%; background:var(--sky-light); margin:0 auto 20px; display:flex; align-items:center; justify-content:center; font-size:14px; font-weight:700; color:var(--sky-dark); transition: transform 4s ease-in-out;">Breathe</div>
          <h4 id="breathInstructionTitle" style="margin-bottom:15px;">Click beneath to initiate the Senior Breathing Assistant Program</h4>
          <button type="button" class="btn-primary" onclick="runSimulatedBreathingAppLoop()">Start 4-4-4 Breathing Exercise Routine</button>
        </div>
      `;
      break;

    case "exerciseRecommendation":
      title.innerText = "13. Exercise Recommendation System Engine Matrix";
      body.innerHTML = `
        <p style="font-size:14px; margin-bottom:15px;">Tailored physical training movements adjusted for patient profile constraints: <strong>Age ${AppState.user.age}, Mobility Level: Standard Baseline</strong>.</p>
        <div class="exercise-grid">
          <div class="ex-card" onclick="alert('Displaying complete steps for structural Chair Yoga exercises.')">
            <h4 style="color:var(--sky-dark);">🧘 Chair Yoga Sequence</h4>
            <p style="font-size:12px; color:var(--text-muted); margin-top:4px;">15 Minutes duration. Focused entirely on joint mobility safety.</p>
          </div>
          <div class="ex-card" onclick="alert('Displaying targeted tracking steps for structured outdoor paths.')">
            <h4 style="color:var(--sage);">🚶 Cadence Cardiovascular Walk</h4>
            <p style="font-size:12px; color:var(--text-muted); margin-top:4px;">20 Minutes duration. Maintain a balanced pacing rhythm.</p>
          </div>
        </div>
      `;
      break;

    case "nutritionGuidance":
      title.innerText = "14. Nutrition & Hydration Guidance Systems Portal";
      body.innerHTML = `
        <div style="background:white; border:1px solid var(--border); padding:16px; border-radius:var(--radius-sm); margin-bottom:20px;">
          <h4 style="color:var(--coral); margin-bottom:8px;">Target Dietary Regimen Plan Matrix</h4>
          <ul style="padding-left:20px; font-size:14px; line-height:1.8;">
            <li>High Lean Protein Intake, Controlled Carbohydrates Profiles</li>
            <li>Target Hydration Volume Metrics: 2.5 Liters daily limit metrics</li>
            <li>Restricted Dietary Sodium Element Caps (&lt; 2g daily boundary)</li>
          </ul>
        </div>
        <button class="btn-primary" style="width:100%; justify-content:center;" onclick="alert('Customized dietary manifest sent directly to registered email.')">Generate Weekly Personalized Meal Blueprints</button>
      `;
      break;
  }
}

function closeAppModal() {
  document.getElementById("systemAppOverlay").style.display = "none";
}

/**
 * RECONSTRUCTION SYSTEM INPUT AND REGISTRATION ENGINE MUTATION LOGIC
 */
function evaluateAgeClassificationFromDob(dobValue) {
  const noticeDiv = document.getElementById("ageClassificationNotice");
  if (!noticeDiv) return;
  
  const parsedAge = calculateAgeFromDobString(dobValue);
  if (parsedAge >= 60) {
    noticeDiv.innerText = `System Classification Target: Senior Citizen Portal Activated (Evaluated Age: ${parsedAge})`;
  } else {
    noticeDiv.innerText = `System Classification Target: Standard Portal Active (Evaluated Age: ${parsedAge})`;
  }
  evaluateGenderOptionsFromReg(document.getElementById("regGender").value, parsedAge);
}

function evaluateGenderOptionsFromReg(genderValue, explicitAge) {
  let activeAge = explicitAge;
  if (activeAge === undefined) {
    activeAge = calculateAgeFromDobString(document.getElementById("regDob").value);
  }
  const targetedModule = document.getElementById("womenHealthModule");
  if (!targetedModule) return;
  if (genderValue === "Female" && activeAge >= 45 && activeAge <= 60) {
    targetedModule.style.display = "block";
  } else {
    targetedModule.style.display = "none";
  }
}

function handleVitalsUpdateSubmit(event) {
  event.preventDefault();
  AppState.vitals.bloodPressure = document.getElementById("vitBP").value;
  AppState.vitals.bloodSugar = document.getElementById("vitBS").value;
  AppState.vitals.heartRate = document.getElementById("vitHR").value;
  AppState.vitals.weight = document.getElementById("vitWG").value;
  AppState.vitals.dailyWellness = document.getElementById("vitWell").value;

  saveStateToLocalPipeline();
  closeAppModal();
}

/**
 * CHAT INTEGRATION AND INTERNAL BOT SIMULATOR SCHEDULERS
 */
function renderModalChatLogs() {
  const targetLogBox = document.getElementById("modalChatLogs");
  if (!targetLogBox) return;
  targetLogBox.innerHTML = "";
  AppState.chatLogs.forEach(m => {
    const d = document.createElement("div");
    d.className = `msg ${m.sender}`;
    d.innerText = m.text;
    targetLogBox.appendChild(d);
  });
  targetLogBox.scrollTop = targetLogBox.scrollHeight;
}

function sendChatMessagePipeline() {
  const inp = document.getElementById("chatInputField");
  if (!inp || !inp.value.trim()) return;
  const txt = inp.value.trim();
  
  AppState.chatLogs.push({ sender: "user", text: txt });
  inp.value = "";
  renderModalChatLogs();

  // Run the prompt through the simulated Gemini AI core engine
  setTimeout(() => {
    let aiResponseString = "I have recorded that input tracking data query pattern. Can you provide any more details regarding current daily symptoms?";
    const normalizedInput = txt.toLowerCase();

    if (normalizedInput.includes("medicine") || normalizedInput.includes("take")) {
      const skippedMedsList = AppState.medications.filter(m => !m.taken).map(m => m.name).join(', ');
      aiResponseString = skippedMedsList 
        ? `According to your schedule logs, you still need to take: ${skippedMedsList}. Let me know once you have completed this.`
        : "Excellent medical tracking status data parameters detected! All scheduled medication loops are marked complete.";
    } else if (normalizedInput.includes("hospital") || normalizedInput.includes("doctor")) {
      aiResponseString = "Emergency Map Node indicates City Central General Hospital is 0.8 km away. I can guide your family to this location instantly.";
    } else if (normalizedInput.includes("prescription") || normalizedInput.includes("explain")) {
      aiResponseString = `Analyzing active profile prescriptions: Metformin is used to optimize blood sugar metrics. Lisinopril manages blood pressure stability tracking. Always follow doctor parameters closely.`;
    } else if (normalizedInput.includes("fever") || normalizedInput.includes("headache") || normalizedInput.includes("cough")) {
      aiResponseString = "[Symptom Analysis]: Your reported symptoms could indicate a mild seasonal infection. Recommended Action: Please consult a General Physician. Warning Signs: If you experience difficulty breathing, seek immediate medical attention.";
    } else if (normalizedInput.includes("period") || normalizedInput.includes("menstrual") || normalizedInput.includes("cycle")) {
      if (AppState.user.gender === 'Female' && AppState.user.age > 10 && AppState.user.age < 54) {
        aiResponseString = "You can interact with your newly loaded inline panel on the home section to commit baseline date changes instantly.";
      } else {
        aiResponseString = "The cycle tracking panel layout loads exclusively for female patients within target reproductive timelines. Let me know if you need help logs with alternate metrics.";
      }
    }

    AppState.chatLogs.push({ sender: "ai", text: aiResponseString });
    renderModalChatLogs();
    saveStateToLocalPipeline();
  }, 750);
}

function executePresetVoiceCommand(cmdText) {
  const inp = document.getElementById("chatInputField");
  if (inp) {
    inp.value = cmdText;
    sendChatMessagePipeline();
  }
}

function triggerSimulatedVoiceCommand() {
  alert("Voice Recognition System Mic Engaged... Executing default senior audio test pattern.");
  executePresetVoiceCommand("Did I take my medicine today?");
}

/**
 * MEDICATION REMINDER CONTROLLER INTERACTIVE RULES
 */
function renderModalMedicationEntries() {
  const box = document.getElementById("modalMedList");
  if (!box) return;
  box.innerHTML = "";
  AppState.medications.forEach(m => {
    const card = document.createElement("div");
    card.className = "list-item-card";
    card.innerHTML = `
      <div>
        <strong>${m.name} (${m.dose})</strong>
        <div style="font-size:12px; color:var(--text-muted);">Scheduled Daily Time: ${m.time}</div>
      </div>
      <div style="display:flex; gap:8px; align-items:center;">
        <button class="badge-p ${m.taken ? 'success' : 'danger'}" style="border:none; cursor:pointer;" onclick="toggleMedicationTakenState(${m.id})">
          ${m.taken ? '✓ Logged Taken' : '⚪ Mark Dose'}
        </button>
        <button style="background:none; border:none; color:var(--coral); font-size:18px; cursor:pointer; padding:4px;" onclick="deleteMedicationPipeline(${m.id})">&times;</button>
      </div>
    `;
    box.appendChild(card);
  });
}

function toggleMedicationTakenState(id) {
  const match = AppState.medications.find(m => m.id === id);
  if (match) {
    match.taken = !match.taken;
    saveStateToLocalPipeline();
    renderModalMedicationEntries();
  }
}

function handleMedicationAdd(event) {
  event.preventDefault();
  const nameInp = document.getElementById("newMedName");
  const timeInp = document.getElementById("newMedTime");
  
  const payload = {
    id: Date.now(),
    name: nameInp.value.trim(),
    dose: "As Directed",
    time: timeInp.value.trim(),
    taken: false
  };

  AppState.medications.push(payload);
  nameInp.value = "";
  timeInp.value = "";
  
  saveStateToLocalPipeline();
  renderModalMedicationEntries();
}

function deleteMedicationPipeline(id) {
  AppState.medications = AppState.medications.filter(m => m.id !== id);
  saveStateToLocalPipeline();
  renderModalMedicationEntries();
}

/**
 * CRISIS SIMULATION LOGIC CONTROLLER
 */
function simulateSosTriggerDeployment() {
  const logBox = document.getElementById("sosLogTerminal");
  if (!logBox) return;

  logBox.innerHTML = "[SYSTEM EMERGENCY OVERRIDE TRIGGERED]\n";
  
  setTimeout(() => { logBox.innerHTML += `▸ Extracting local geographical parameters (Latitude/Longitude Baseline)...\n`; }, 300);
  setTimeout(() => { logBox.innerHTML += `▸ Querying medical file registry payload metadata for: [ ${AppState.user.name} ]\n`; }, 700);
  setTimeout(() => { logBox.innerHTML += `▸ Compiling encrypted data stream packet matrix...\n`; }, 1100);
  setTimeout(() => { 
    logBox.innerHTML += `\n[BROADCAST COMPLETE] - Signals successfully pushed across fallback networks to:\n`;
    logBox.innerHTML += ` 📲 Primary Family Node: ${AppState.user.emergencyContactName} (${AppState.user.emergencyContactPhone})\n`;
    logBox.innerHTML += ` 🚑 Emergency Medical Services (Local Response Base dispatch protocol sequence generated).\n`;
    
    // Log the successful triage transaction to internal state lists
    const freshLog = {
      id: Math.floor(Math.random() * 900) + 100,
      timestamp: new Date().toLocaleString(),
      patient: AppState.user.name,
      triage: "Active Dispatch"
    };
    AppState.systemSosLogs.unshift(freshLog);
    saveStateToLocalPipeline();
  }, 1600);
}

/**
 * WELLNESS SELF-ASSESSMENT COMPONENT RENDER ENGINE INTERACTIVE ACTIONS
 */
function submitWellnessCheckResponse(logText, stressScale) {
  AppState.wellnessCheck.currentStatus = logText;
  AppState.wellnessCheck.stressLevel = stressScale;
  saveStateToLocalPipeline();
  
  const feedback = document.getElementById("wellnessFeedbackResponse");
  if (feedback) {
    feedback.innerText = `✓ Log Committed: "${logText}" (Stress level context classified as [${stressScale}]). SilverCare data arrays updated successfully.`;
  }
}

/**
 * RESPIRATORY BIOFEEDBACK APP LOOP SIMULATION
 */
function runSimulatedBreathingAppLoop() {
  const title = document.getElementById("breathInstructionTitle");
  const circle = document.getElementById("breathingCircleVisual");
  if (!title || !circle) return;

  let currentStepIndex = 0;
  const cyclesArray = [
    { text: "🌬️ Breathe In deeply...", scale: "scale(1.4)", bg: "#E8F5EE" },
    { text: "🛑 Hold that breath...", scale: "scale(1.4)", bg: "#fff6e0" },
    { text: "💨 Exhale slowly...", scale: "scale(1.0)", bg: "#EBF4FF" }
  ];

  function executeBreathingStep() {
    if (!document.getElementById("breathingCircleVisual")) return; // Guard break if modal drops
    const data = cyclesArray[currentStepIndex];
    title.innerText = data.text;
    circle.style.transform = data.scale;
    circle.style.backgroundColor = data.bg;
    
    currentStepIndex = (currentStepIndex + 1) % cyclesArray.length;
    setTimeout(executeBreathingStep, 4000);
  }

  executeBreathingStep();
}

// Attach lifecycle events onto startup pipeline sequences hooks
window.addEventListener("DOMContentLoaded", initGlobalStatePipeline);
