// RRB Notification Monitor - JavaScript Application (Fixed Version)

// Application data from JSON
const appData = {
  "rrb_regions": [
    {"id": 1, "name": "RRB Ahmedabad", "website": "www.rrbahmedabad.gov.in", "email": "as-rrbadi@nic.in", "active": true},
    {"id": 2, "name": "RRB Ajmer", "website": "www.rrbajmer.gov.in", "email": "rrb-ajm-rj@nic.in", "active": true},
    {"id": 3, "name": "RRB Allahabad", "website": "www.rrbald.gov.in", "email": "chairmanrrbald@ncr.railnet.gov.in", "active": false},
    {"id": 4, "name": "RRB Bengaluru", "website": "www.rrbbnc.gov.in", "email": "enquiry.rrbsbc@gmail.com", "active": true},
    {"id": 5, "name": "RRB Bhopal", "website": "https://rrbbhopal.gov.in", "email": "msrrbbpl@gmail.com", "active": true},
    {"id": 6, "name": "RRB Bhubaneshwar", "website": "https://rrbbbs.gov.in/", "email": "rrbbbs.od@gov.in", "active": false},
    {"id": 7, "name": "RRB Bilaspur", "website": "www.rrbbilaspur.gov.in", "email": "rrbbsp@secr.railnet.gov.in", "active": true},
    {"id": 8, "name": "RRB Chandigarh", "website": "https://www.rrbcdg.gov.in", "email": "rrbcdg@railnet.gov.in", "active": true},
    {"id": 9, "name": "RRB Chennai", "website": "www.rrbchennai.gov.in", "email": "rrbmas@sr.railnet.gov.in", "active": true},
    {"id": 10, "name": "RRB Gorakhpur", "website": "www.rrbgkp.gov.in", "email": "asrrb.gr-up@gov.in", "active": false},
    {"id": 11, "name": "RRB Guwahati", "website": "www.rrbguwahati.gov.in", "email": "crrb-as@nic.in", "active": true},
    {"id": 12, "name": "RRB Jammu & Srinagar", "website": "www.rrbjammu.nic.in", "email": "rrb-jk@nic.in", "active": true},
    {"id": 13, "name": "RRB Kolkata", "website": "www.rrbkolkata.gov.in", "email": "kolrrb@gmail.com", "active": true},
    {"id": 14, "name": "RRB Malda", "website": "www.rrbmalda.gov.in", "email": "rrbmalda-wb@nic.in", "active": false},
    {"id": 15, "name": "RRB Mumbai", "website": "www.rrbmumbai.gov.in", "email": "asrrb-mum@nic.in", "active": true},
    {"id": 16, "name": "RRB Muzaffarpur", "website": "www.rrbmuzaffarpur.gov.in", "email": "rrbmfp-bih@nic.in", "active": true},
    {"id": 17, "name": "RRB Patna", "website": "www.rrbpatna.gov.in", "email": "rrbpatna@nic.in", "active": false},
    {"id": 18, "name": "RRB Ranchi", "website": "www.rrbranchi.gov.in", "email": "rrb-ranchi@gov.in", "active": true},
    {"id": 19, "name": "RRB Secunderabad", "website": "https://rrbsecunderabad.gov.in", "email": "asrrb@scr.railnet.gov.in", "active": true},
    {"id": 20, "name": "RRB Siliguri", "website": "www.rrbsiliguri.gov.in", "email": "rrb.siliguri-wb@nic.in", "active": false},
    {"id": 21, "name": "RRB Thiruvananthapuram", "website": "https://rrbthiruvananthapuram.gov.in", "email": "rrbtvm.ker@nic.in", "active": true}
  ],
  "exam_types": [
    {"id": "group-d", "name": "Group D", "description": "Level 1 posts like Track Maintainer, Assistant Pointsman"},
    {"id": "ntpc", "name": "NTPC", "description": "Non-Technical Popular Categories - Graduate & Under Graduate"},
    {"id": "alp", "name": "ALP", "description": "Assistant Loco Pilot"},
    {"id": "technician", "name": "Technician", "description": "Various Technical Posts"},
    {"id": "je", "name": "JE", "description": "Junior Engineer, DMS, CMA"},
    {"id": "rpf-si", "name": "RPF SI", "description": "Railway Protection Force Sub Inspector"},
    {"id": "rpf-constable", "name": "RPF Constable", "description": "Railway Protection Force Constable"},
    {"id": "paramedical", "name": "Paramedical", "description": "Paramedical Staff Posts"},
    {"id": "ministerial", "name": "Ministerial", "description": "Ministerial & Isolated Categories"}
  ],
  "sample_notifications": [
    {
      "id": 1,
      "region": "RRB Chennai",
      "examType": "Group D",
      "title": "RRB Group D 2025 Exam Date Announced",
      "description": "Computer Based Test scheduled from 17th November to end of December 2025",
      "timestamp": "2025-10-04T10:30:00Z",
      "status": "new",
      "priority": "high"
    },
    {
      "id": 2,
      "region": "RRB Mumbai",
      "examType": "NTPC",
      "title": "RRB NTPC CBT 2 Admit Card Released",
      "description": "Candidates can download admit cards from official website",
      "timestamp": "2025-10-04T09:15:00Z",
      "status": "new",
      "priority": "high"
    },
    {
      "id": 3,
      "region": "RRB Ahmedabad",
      "examType": "ALP",
      "title": "RRB ALP Document Verification Schedule",
      "description": "DV scheduled from 13th October to 22nd October 2025",
      "timestamp": "2025-10-04T08:45:00Z",
      "status": "read",
      "priority": "medium"
    },
    {
      "id": 4,
      "region": "RRB Kolkata",
      "examType": "JE",
      "title": "RRB JE 2025 Notification Released",
      "description": "2570 vacancies for Junior Engineer, DMS and CMA posts",
      "timestamp": "2025-10-04T07:20:00Z",
      "status": "read",
      "priority": "high"
    },
    {
      "id": 5,
      "region": "RRB Chandigarh",
      "examType": "RPF Constable",
      "title": "RPF Constable Result Declaration",
      "description": "Final result for RPF Constable recruitment declared",
      "timestamp": "2025-10-03T16:30:00Z",
      "status": "archived",
      "priority": "medium"
    }
  ]
};

// Application state
let applicationState = {
  currentTab: 'dashboard',
  notifications: [...appData.sample_notifications],
  regions: [...appData.rrb_regions],
  settings: {
    emailNotifications: true,
    smsNotifications: false,
    pushNotifications: true,
    soundAlerts: true,
    updateFrequency: 'realtime',
    selectedExamTypes: ['group-d', 'ntpc', 'alp', 'je']
  },
  filters: {
    region: '',
    examType: '',
    status: '',
    search: ''
  },
  lastUpdate: new Date(),
  notificationIdCounter: 6,
  charts: {}
};

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
  initializeApp();
});

function initializeApp() {
  setupEventListeners();
  updateCurrentTime();
  updateDashboard();
  renderRegions();
  renderNotificationsFeed();
  renderSettings();
  renderHistory();
  
  // Start intervals
  setInterval(updateCurrentTime, 1000);
  setInterval(simulateNotifications, 30000); // Every 30 seconds
  setInterval(updateDashboard, 60000); // Every minute
}

function setupEventListeners() {
  // Navigation tabs - Fixed event delegation
  const navTabs = document.querySelectorAll('.nav-tab');
  navTabs.forEach(tab => {
    tab.addEventListener('click', function(e) {
      e.preventDefault();
      const tabName = this.dataset.tab;
      switchTab(tabName);
    });
  });
  
  // Search functionality
  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('input', handleSearch);
  }
  
  // Filters
  setupFilters();
  
  // Bulk actions
  setupBulkActions();
  
  // Settings
  setupSettingsEvents();
  
  // Export functionality
  const exportHistoryBtn = document.getElementById('exportHistoryBtn');
  if (exportHistoryBtn) {
    exportHistoryBtn.addEventListener('click', exportHistory);
  }
}

function setupFilters() {
  const regionFilter = document.getElementById('regionFilter');
  const examTypeFilter = document.getElementById('examTypeFilter');
  const historyStatusFilter = document.getElementById('historyStatusFilter');
  
  if (regionFilter) {
    regionFilter.addEventListener('change', handleRegionFilter);
    populateRegionFilter();
  }
  
  if (examTypeFilter) {
    examTypeFilter.addEventListener('change', handleExamTypeFilter);
    populateExamTypeFilter();
  }
  
  if (historyStatusFilter) {
    historyStatusFilter.addEventListener('change', handleHistoryStatusFilter);
  }
}

function setupBulkActions() {
  const monitorAllBtn = document.getElementById('monitorAllBtn');
  const stopAllBtn = document.getElementById('stopAllBtn');
  
  if (monitorAllBtn) {
    monitorAllBtn.addEventListener('click', function() {
      toggleAllRegions(true);
    });
  }
  
  if (stopAllBtn) {
    stopAllBtn.addEventListener('click', function() {
      toggleAllRegions(false);
    });
  }
}

function setupSettingsEvents() {
  const saveSettingsBtn = document.getElementById('saveSettingsBtn');
  const resetSettingsBtn = document.getElementById('resetSettingsBtn');
  
  if (saveSettingsBtn) {
    saveSettingsBtn.addEventListener('click', function(e) {
      e.preventDefault();
      saveSettings();
    });
  }
  
  if (resetSettingsBtn) {
    resetSettingsBtn.addEventListener('click', function(e) {
      e.preventDefault();
      resetSettings();
    });
  }
}

// Navigation functions - Fixed
function switchTab(tabName) {
  console.log('Switching to tab:', tabName);
  
  // Update active tab
  const navTabs = document.querySelectorAll('.nav-tab');
  const tabContents = document.querySelectorAll('.tab-content');
  
  navTabs.forEach(tab => {
    tab.classList.remove('active');
    if (tab.dataset.tab === tabName) {
      tab.classList.add('active');
    }
  });
  
  // Update active content
  tabContents.forEach(content => {
    content.classList.remove('active');
    if (content.id === tabName) {
      content.classList.add('active');
    }
  });
  
  applicationState.currentTab = tabName;
  
  // Render specific content based on tab
  switch(tabName) {
    case 'dashboard':
      updateDashboard();
      break;
    case 'regions':
      renderRegions();
      break;
    case 'notifications':
      renderNotificationsFeed();
      break;
    case 'settings':
      renderSettings();
      break;
    case 'history':
      renderHistory();
      break;
    case 'analytics':
      setTimeout(renderAnalytics, 100);
      break;
    case 'help':
      // Help content is static, no need to render
      break;
  }
}

// Time functions
function updateCurrentTime() {
  const now = new Date();
  const timeString = now.toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });
  
  const currentTimeElement = document.getElementById('currentTime');
  if (currentTimeElement) {
    currentTimeElement.textContent = timeString;
  }
}

// Dashboard functions
function updateDashboard() {
  const activeRegions = applicationState.regions.filter(r => r.active).length;
  const todayNotifications = applicationState.notifications.filter(n => {
    const notificationDate = new Date(n.timestamp);
    const today = new Date();
    return notificationDate.toDateString() === today.toDateString();
  }).length;
  
  const activeRegionsElement = document.getElementById('activeRegionsCount');
  const todayNotificationsElement = document.getElementById('todayNotifications');
  const lastUpdateElement = document.getElementById('lastUpdate');
  
  if (activeRegionsElement) activeRegionsElement.textContent = activeRegions;
  if (todayNotificationsElement) todayNotificationsElement.textContent = todayNotifications;
  if (lastUpdateElement) lastUpdateElement.textContent = getTimeAgo(applicationState.lastUpdate);
  
  renderRecentActivity();
}

function renderRecentActivity() {
  const recentActivityElement = document.getElementById('recentActivity');
  if (!recentActivityElement) return;
  
  const recentNotifications = applicationState.notifications
    .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
    .slice(0, 5);
  
  recentActivityElement.innerHTML = recentNotifications.map(notification => `
    <div class="activity-item">
      <div class="activity-icon">
        <i class="fas fa-bell"></i>
      </div>
      <div class="activity-content">
        <div class="activity-title">${notification.title}</div>
        <div class="activity-time">${notification.region} • ${getTimeAgo(new Date(notification.timestamp))}</div>
      </div>
    </div>
  `).join('');
}

// Regions functions
function renderRegions() {
  const regionsGrid = document.getElementById('regionsGrid');
  if (!regionsGrid) return;
  
  regionsGrid.innerHTML = applicationState.regions.map(region => `
    <div class="region-card">
      <div class="region-header">
        <div>
          <div class="region-name">${region.name}</div>
          <div class="region-website">${region.website}</div>
        </div>
        <div class="region-toggle">
          <input type="checkbox" id="toggle-${region.id}" class="toggle-switch" ${region.active ? 'checked' : ''}>
          <label for="toggle-${region.id}" class="toggle-slider" onclick="toggleRegion(${region.id})"></label>
        </div>
      </div>
      <div class="region-status">
        <div class="status-dot ${region.active ? 'active' : ''}"></div>
        <span class="status-text">${region.active ? 'Active Monitoring' : 'Monitoring Stopped'}</span>
      </div>
    </div>
  `).join('');
}

function toggleRegion(regionId) {
  const region = applicationState.regions.find(r => r.id === regionId);
  if (region) {
    region.active = !region.active;
    renderRegions();
    updateDashboard();
  }
}

function toggleAllRegions(active) {
  applicationState.regions.forEach(region => {
    region.active = active;
  });
  renderRegions();
  updateDashboard();
}

// Notifications functions
function renderNotificationsFeed() {
  const notificationsFeed = document.getElementById('notificationsFeed');
  if (!notificationsFeed) return;
  
  const filteredNotifications = getFilteredNotifications();
  
  if (filteredNotifications.length === 0) {
    notificationsFeed.innerHTML = `
      <div class="notification-item">
        <div class="notification-title">No notifications found</div>
        <div class="notification-description">Try adjusting your filters or check back later.</div>
      </div>
    `;
    return;
  }
  
  notificationsFeed.innerHTML = filteredNotifications.map(notification => `
    <div class="notification-item priority-${notification.priority}">
      <div class="notification-header">
        <div class="notification-meta">
          <span class="notification-region">${notification.region}</span>
          <span class="notification-exam-type">${notification.examType}</span>
        </div>
        <div class="notification-time">${getTimeAgo(new Date(notification.timestamp))}</div>
      </div>
      <div class="notification-title">${notification.title}</div>
      <div class="notification-description">${notification.description}</div>
      <div class="notification-actions">
        <button class="btn btn--sm btn--primary" onclick="viewNotificationDetails(${notification.id})">
          <i class="fas fa-eye"></i> View Details
        </button>
        <button class="btn btn--sm btn--outline" onclick="markAsRead(${notification.id})">
          <i class="fas fa-check"></i> Mark as Read
        </button>
      </div>
    </div>
  `).join('');
}

function getFilteredNotifications() {
  return applicationState.notifications.filter(notification => {
    const matchesRegion = !applicationState.filters.region || 
                         notification.region.includes(applicationState.filters.region);
    const matchesExamType = !applicationState.filters.examType || 
                           notification.examType === applicationState.filters.examType;
    const matchesSearch = !applicationState.filters.search || 
                         notification.title.toLowerCase().includes(applicationState.filters.search.toLowerCase()) ||
                         notification.description.toLowerCase().includes(applicationState.filters.search.toLowerCase());
    
    return matchesRegion && matchesExamType && matchesSearch;
  }).sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
}

function simulateNotifications() {
  const activeRegions = applicationState.regions.filter(r => r.active);
  if (activeRegions.length === 0) return;
  
  // Randomly generate a new notification
  if (Math.random() < 0.3) { // 30% chance every 30 seconds
    const randomRegion = activeRegions[Math.floor(Math.random() * activeRegions.length)];
    const randomExamType = appData.exam_types[Math.floor(Math.random() * appData.exam_types.length)];
    
    const newNotification = {
      id: applicationState.notificationIdCounter++,
      region: randomRegion.name,
      examType: randomExamType.name,
      title: generateRandomNotificationTitle(randomExamType.name),
      description: generateRandomNotificationDescription(),
      timestamp: new Date().toISOString(),
      status: 'new',
      priority: ['high', 'medium', 'low'][Math.floor(Math.random() * 3)]
    };
    
    applicationState.notifications.unshift(newNotification);
    applicationState.lastUpdate = new Date();
    
    // Update UI
    updateDashboard();
    if (applicationState.currentTab === 'notifications') {
      renderNotificationsFeed();
    }
    if (applicationState.currentTab === 'history') {
      renderHistory();
    }
    
    // Play sound if enabled
    if (applicationState.settings.soundAlerts) {
      playNotificationSound();
    }
  }
}

function generateRandomNotificationTitle(examType) {
  const titles = [
    `${examType} 2025 Application Form Released`,
    `${examType} Admit Card Download Available`,
    `${examType} Result Declared - Check Now`,
    `${examType} Exam Date Revised`,
    `${examType} Document Verification Schedule`,
    `${examType} Cut-off Marks Released`,
    `${examType} Medical Examination Notice`,
    `${examType} Final Merit List Published`
  ];
  return titles[Math.floor(Math.random() * titles.length)];
}

function generateRandomNotificationDescription() {
  const descriptions = [
    'Candidates can download from the official website using registration number and password',
    'Check the official notification for detailed instructions and important dates',
    'All eligible candidates are advised to visit the official website for updates',
    'Please refer to the official website for complete details and guidelines',
    'Important notice for all registered candidates - check immediately',
    'Updated schedule available on the official RRB website'
  ];
  return descriptions[Math.floor(Math.random() * descriptions.length)];
}

// Filter functions
function populateRegionFilter() {
  const regionFilter = document.getElementById('regionFilter');
  if (!regionFilter) return;
  
  const regions = [...new Set(applicationState.notifications.map(n => n.region))].sort();
  regions.forEach(region => {
    const option = document.createElement('option');
    option.value = region;
    option.textContent = region;
    regionFilter.appendChild(option);
  });
}

function populateExamTypeFilter() {
  const examTypeFilter = document.getElementById('examTypeFilter');
  if (!examTypeFilter) return;
  
  appData.exam_types.forEach(examType => {
    const option = document.createElement('option');
    option.value = examType.name;
    option.textContent = examType.name;
    examTypeFilter.appendChild(option);
  });
}

function handleSearch(event) {
  applicationState.filters.search = event.target.value;
  renderNotificationsFeed();
}

function handleRegionFilter(event) {
  applicationState.filters.region = event.target.value;
  renderNotificationsFeed();
}

function handleExamTypeFilter(event) {
  applicationState.filters.examType = event.target.value;
  renderNotificationsFeed();
}

function handleHistoryStatusFilter(event) {
  applicationState.filters.status = event.target.value;
  renderHistory();
}

// Settings functions - Fixed
function renderSettings() {
  const examTypesSettings = document.getElementById('examTypesSettings');
  if (!examTypesSettings) return;
  
  examTypesSettings.innerHTML = appData.exam_types.map(examType => `
    <div class="setting-item">
      <label class="setting-label">
        <input type="checkbox" value="${examType.id}" 
               ${applicationState.settings.selectedExamTypes.includes(examType.id) ? 'checked' : ''}>
        <span class="checkmark"></span>
        ${examType.name} - ${examType.description}
      </label>
    </div>
  `).join('');
  
  // Load current settings
  const emailNotifications = document.getElementById('emailNotifications');
  const smsNotifications = document.getElementById('smsNotifications');
  const pushNotifications = document.getElementById('pushNotifications');
  const soundAlerts = document.getElementById('soundAlerts');
  const updateFrequency = document.getElementById('updateFrequency');
  
  if (emailNotifications) emailNotifications.checked = applicationState.settings.emailNotifications;
  if (smsNotifications) smsNotifications.checked = applicationState.settings.smsNotifications;
  if (pushNotifications) pushNotifications.checked = applicationState.settings.pushNotifications;
  if (soundAlerts) soundAlerts.checked = applicationState.settings.soundAlerts;
  if (updateFrequency) updateFrequency.value = applicationState.settings.updateFrequency;
}

function saveSettings() {
  const emailNotifications = document.getElementById('emailNotifications');
  const smsNotifications = document.getElementById('smsNotifications');
  const pushNotifications = document.getElementById('pushNotifications');
  const soundAlerts = document.getElementById('soundAlerts');
  const updateFrequency = document.getElementById('updateFrequency');
  
  applicationState.settings = {
    emailNotifications: emailNotifications ? emailNotifications.checked : true,
    smsNotifications: smsNotifications ? smsNotifications.checked : false,
    pushNotifications: pushNotifications ? pushNotifications.checked : true,
    soundAlerts: soundAlerts ? soundAlerts.checked : true,
    updateFrequency: updateFrequency ? updateFrequency.value : 'realtime',
    selectedExamTypes: Array.from(document.querySelectorAll('#examTypesSettings input:checked'))
                           .map(input => input.value)
  };
  
  alert('Settings saved successfully!');
}

function resetSettings() {
  applicationState.settings = {
    emailNotifications: true,
    smsNotifications: false,
    pushNotifications: true,
    soundAlerts: true,
    updateFrequency: 'realtime',
    selectedExamTypes: ['group-d', 'ntpc', 'alp', 'je']
  };
  
  renderSettings();
  alert('Settings reset to default values!');
}

// History functions - Fixed
function renderHistory() {
  const historyTableBody = document.getElementById('historyTableBody');
  if (!historyTableBody) return;
  
  const filteredHistory = applicationState.notifications.filter(notification => {
    return !applicationState.filters.status || notification.status === applicationState.filters.status;
  });
  
  historyTableBody.innerHTML = filteredHistory.map(notification => `
    <tr>
      <td>${new Date(notification.timestamp).toLocaleString('en-IN')}</td>
      <td>${notification.region}</td>
      <td>${notification.examType}</td>
      <td>${notification.title}</td>
      <td><span class="priority-badge ${notification.priority}">${notification.priority.toUpperCase()}</span></td>
      <td><span class="status status--${getStatusType(notification.status)}">${notification.status.toUpperCase()}</span></td>
      <td>
        <button class="btn btn--sm btn--outline" onclick="viewNotificationDetails(${notification.id})">
          <i class="fas fa-eye"></i>
        </button>
      </td>
    </tr>
  `).join('');
}

function getStatusType(status) {
  switch(status) {
    case 'new': return 'info';
    case 'read': return 'success';
    case 'archived': return 'warning';
    default: return 'info';
  }
}

// Analytics functions - Fixed
function renderAnalytics() {
  // Destroy existing charts to prevent conflicts
  Object.values(applicationState.charts).forEach(chart => {
    if (chart && typeof chart.destroy === 'function') {
      chart.destroy();
    }
  });
  
  applicationState.charts = {};
  
  setTimeout(() => {
    renderTrendsChart();
    renderRegionsChart();
    renderExamTypesChart();
  }, 50);
}

function renderTrendsChart() {
  const ctx = document.getElementById('trendsChart');
  if (!ctx) return;
  
  // Generate mock data for the last 7 days
  const labels = [];
  const data = [];
  
  for (let i = 6; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    labels.push(date.toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric' }));
    data.push(Math.floor(Math.random() * 20) + 5);
  }
  
  applicationState.charts.trendsChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: labels,
      datasets: [{
        label: 'Notifications',
        data: data,
        borderColor: '#1FB8CD',
        backgroundColor: 'rgba(31, 184, 205, 0.1)',
        tension: 0.4,
        fill: true
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false
        }
      },
      scales: {
        y: {
          beginAtZero: true
        }
      }
    }
  });
}

function renderRegionsChart() {
  const ctx = document.getElementById('regionsChart');
  if (!ctx) return;
  
  const regionCounts = {};
  applicationState.notifications.forEach(notification => {
    regionCounts[notification.region] = (regionCounts[notification.region] || 0) + 1;
  });
  
  const sortedRegions = Object.entries(regionCounts)
    .sort(([,a], [,b]) => b - a)
    .slice(0, 8);
  
  applicationState.charts.regionsChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: sortedRegions.map(([region]) => region.replace('RRB ', '')),
      datasets: [{
        label: 'Notifications',
        data: sortedRegions.map(([, count]) => count),
        backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#5D878F', '#DB4545', '#D2BA4C', '#964325', '#944454']
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false
        }
      },
      scales: {
        y: {
          beginAtZero: true
        }
      }
    }
  });
}

function renderExamTypesChart() {
  const ctx = document.getElementById('examTypesChart');
  if (!ctx) return;
  
  const examTypeCounts = {};
  applicationState.notifications.forEach(notification => {
    examTypeCounts[notification.examType] = (examTypeCounts[notification.examType] || 0) + 1;
  });
  
  applicationState.charts.examTypesChart = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: Object.keys(examTypeCounts),
      datasets: [{
        data: Object.values(examTypeCounts),
        backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F', '#DB4545', '#D2BA4C', '#964325', '#944454']
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom'
        }
      }
    }
  });
}

// Utility functions
function getTimeAgo(date) {
  const now = new Date();
  const diffInSeconds = Math.floor((now - date) / 1000);
  
  if (diffInSeconds < 60) {
    return `${diffInSeconds} seconds ago`;
  } else if (diffInSeconds < 3600) {
    const minutes = Math.floor(diffInSeconds / 60);
    return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
  } else if (diffInSeconds < 86400) {
    const hours = Math.floor(diffInSeconds / 3600);
    return `${hours} hour${hours > 1 ? 's' : ''} ago`;
  } else {
    const days = Math.floor(diffInSeconds / 86400);
    return `${days} day${days > 1 ? 's' : ''} ago`;
  }
}

function playNotificationSound() {
  try {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = 800;
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.3);
  } catch (error) {
    console.log('Could not play notification sound:', error);
  }
}

// Action handlers
function viewNotificationDetails(notificationId) {
  const notification = applicationState.notifications.find(n => n.id === notificationId);
  if (notification) {
    alert(`Notification Details:\n\nTitle: ${notification.title}\nRegion: ${notification.region}\nExam Type: ${notification.examType}\nDescription: ${notification.description}\nTime: ${new Date(notification.timestamp).toLocaleString('en-IN')}`);
  }
}

function markAsRead(notificationId) {
  const notification = applicationState.notifications.find(n => n.id === notificationId);
  if (notification) {
    notification.status = 'read';
    renderNotificationsFeed();
    renderHistory();
  }
}

function exportHistory() {
  const csvContent = "data:text/csv;charset=utf-8," + 
    "Date/Time,RRB Region,Exam Type,Title,Priority,Status\n" +
    applicationState.notifications.map(n => 
      `"${new Date(n.timestamp).toLocaleString('en-IN')}","${n.region}","${n.examType}","${n.title}","${n.priority}","${n.status}"`
    ).join("\n");
  
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", "rrb_notification_history.csv");
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}