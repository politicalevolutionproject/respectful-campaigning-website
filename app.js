// Application data
const appData = {
  candidates: [
    {"name": "Sarah Chen", "office": "City Council", "party": "Independent", "pledge_signed": true, "status": "Active", "materials_count": 1, "forums_attended": 3, "last_contact": "2025-08-05"},
    {"name": "Mike Rodriguez", "office": "Mayor", "party": "Democratic", "pledge_signed": true, "status": "Active", "materials_count": 2, "forums_attended": 2, "last_contact": "2025-08-03"},
    {"name": "Lisa Thompson", "office": "School Board", "party": "Non-partisan", "pledge_signed": true, "status": "Active", "materials_count": 1, "forums_attended": 4, "last_contact": "2025-08-07"},
    {"name": "David Park", "office": "County Commission", "party": "Republican", "pledge_signed": false, "status": "Contacted", "materials_count": 5, "forums_attended": 0, "last_contact": "2025-07-28"},
    {"name": "Jennifer Walsh", "office": "City Council", "party": "Democratic", "pledge_signed": true, "status": "Active", "materials_count": 2, "forums_attended": 3, "last_contact": "2025-08-06"},
    {"name": "Robert Kim", "office": "Mayor", "party": "Republican", "pledge_signed": false, "status": "Interested", "materials_count": 3, "forums_attended": 1, "last_contact": "2025-08-01"},
    {"name": "Maria Santos", "office": "School Board", "party": "Non-partisan", "pledge_signed": true, "status": "Active", "materials_count": 1, "forums_attended": 3, "last_contact": "2025-08-04"},
    {"name": "Tom Bradley", "office": "County Commission", "party": "Independent", "pledge_signed": false, "status": "Not Interested", "materials_count": 4, "forums_attended": 0, "last_contact": "2025-07-25"}
  ],
  events: [
    {"title": "Community Forum: Local Economic Development", "date": "2025-08-15", "time": "7:00 PM", "location": "Community Center", "attendance": 45},
    {"title": "Candidate Meet & Greet", "date": "2025-08-22", "time": "6:30 PM", "location": "Library", "attendance": 32},
    {"title": "Policy Discussion: Housing", "date": "2025-08-29", "time": "7:00 PM", "location": "City Hall", "attendance": null}
  ],
  metrics: {"total_candidates": 8, "pledge_signers": 5, "material_reduction": 65, "community_satisfaction": 4.2, "volunteer_hours": 156, "forum_attendance": 38}
};

// Global variables
let currentSection = 'dashboard';
let filteredCandidates = [...appData.candidates];

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
  console.log('App initializing...');
  initializeNavigation();
  initializeDashboard();
  initializeCandidateTracker();
  initializeCompliance();
  initializeCommunity();
  initializeEvaluation();
  initializeForms();
  showSection('dashboard');
});

// Navigation handling
function initializeNavigation() {
  console.log('Initializing navigation...');
  const navItems = document.querySelectorAll('[data-section]');
  console.log('Found nav items:', navItems.length);
  
  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const section = e.target.getAttribute('data-section');
      console.log('Navigation clicked:', section);
      showSection(section);
    });
  });
}

function showSection(sectionName) {
  console.log('Showing section:', sectionName);
  
  // Hide all sections
  const allSections = document.querySelectorAll('.section');
  allSections.forEach(section => {
    section.classList.add('hidden');
  });
  
  // Show selected section
  const targetSection = document.getElementById(sectionName);
  if (targetSection) {
    targetSection.classList.remove('hidden');
    console.log('Section shown:', sectionName);
  } else {
    console.error('Section not found:', sectionName);
  }
  
  // Update navigation active state
  const navItems = document.querySelectorAll('[data-section]');
  navItems.forEach(item => {
    item.classList.remove('active');
    if (item.getAttribute('data-section') === sectionName) {
      item.classList.add('active');
    }
  });
  
  currentSection = sectionName;
  
  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Dashboard initialization
function initializeDashboard() {
  // Wait for Chart.js to be available
  if (typeof Chart === 'undefined') {
    setTimeout(initializeDashboard, 100);
    return;
  }
  
  createPledgeChart();
  createStatusChart();
  renderRecentActivity();
}

function createPledgeChart() {
  const ctx = document.getElementById('pledgeChart');
  if (!ctx) return;
  
  const pledgeSigned = appData.candidates.filter(c => c.pledge_signed).length;
  const pledgeNotSigned = appData.candidates.length - pledgeSigned;
  
  new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Pledge Signed', 'No Pledge'],
      datasets: [{
        data: [pledgeSigned, pledgeNotSigned],
        backgroundColor: ['#1FB8CD', '#B4413C'],
        borderWidth: 0
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            padding: 20,
            usePointStyle: true
          }
        }
      }
    }
  });
}

function createStatusChart() {
  const ctx = document.getElementById('statusChart');
  if (!ctx) return;
  
  const statusCounts = {};
  
  appData.candidates.forEach(candidate => {
    statusCounts[candidate.status] = (statusCounts[candidate.status] || 0) + 1;
  });
  
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: Object.keys(statusCounts),
      datasets: [{
        label: 'Number of Candidates',
        data: Object.values(statusCounts),
        backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5'],
        borderWidth: 0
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
          beginAtZero: true,
          ticks: {
            stepSize: 1
          }
        }
      }
    }
  });
}

function renderRecentActivity() {
  const activityContainer = document.getElementById('recentActivity');
  if (!activityContainer) return;
  
  const activities = [
    { text: "Lisa Thompson attended Policy Discussion: Housing", time: "2 hours ago" },
    { text: "New compliance report submitted for David Park", time: "5 hours ago" },
    { text: "Jennifer Walsh signed the respectful campaigning pledge", time: "1 day ago" },
    { text: "Community Forum: Local Economic Development scheduled", time: "2 days ago" },
    { text: "Mike Rodriguez updated campaign materials", time: "3 days ago" }
  ];
  
  const activityHTML = activities.map(activity => `
    <div class="activity-item">
      <div class="activity-text">${activity.text}</div>
      <div class="activity-time">${activity.time}</div>
    </div>
  `).join('');
  
  activityContainer.innerHTML = activityHTML;
}

// Candidate Tracker
function initializeCandidateTracker() {
  renderCandidatesList();
  initializeFilters();
  populateViolationCandidates();
}

function renderCandidatesList() {
  const container = document.getElementById('candidatesList');
  if (!container) return;
  
  if (filteredCandidates.length === 0) {
    container.innerHTML = '<div class="empty-state"><h3>No candidates found</h3><p>Try adjusting your filters or add a new candidate.</p></div>';
    return;
  }
  
  const candidatesHTML = filteredCandidates.map(candidate => `
    <div class="candidate-card">
      <div class="candidate-info">
        <div class="candidate-name">${candidate.name}</div>
        <div class="candidate-details">
          <span class="candidate-detail">${candidate.office}</span>
          <span class="candidate-detail">${candidate.party}</span>
          <span class="candidate-detail">Last contact: ${formatDate(candidate.last_contact)}</span>
        </div>
        <div class="candidate-metrics">
          <span>Materials: ${candidate.materials_count}</span>
          <span>Forums: ${candidate.forums_attended}</span>
        </div>
      </div>
      <div class="candidate-actions">
        <span class="status-badge status-badge--${candidate.status.toLowerCase().replace(' ', '-')}">${candidate.status}</span>
        <span class="pledge-badge pledge-badge--${candidate.pledge_signed ? 'signed' : 'not-signed'}">
          ${candidate.pledge_signed ? '✓ Pledge Signed' : '✗ No Pledge'}
        </span>
        <button class="btn btn--outline btn--sm" onclick="editCandidate('${candidate.name}')">Edit</button>
      </div>
    </div>
  `).join('');
  
  container.innerHTML = candidatesHTML;
}

function initializeFilters() {
  const statusFilter = document.getElementById('statusFilter');
  const pledgeFilter = document.getElementById('pledgeFilter');
  
  if (statusFilter) statusFilter.addEventListener('change', applyFilters);
  if (pledgeFilter) pledgeFilter.addEventListener('change', applyFilters);
}

function applyFilters() {
  const statusFilter = document.getElementById('statusFilter');
  const pledgeFilter = document.getElementById('pledgeFilter');
  
  const statusValue = statusFilter ? statusFilter.value : '';
  const pledgeValue = pledgeFilter ? pledgeFilter.value : '';
  
  filteredCandidates = appData.candidates.filter(candidate => {
    const statusMatch = !statusValue || candidate.status === statusValue;
    const pledgeMatch = !pledgeValue || candidate.pledge_signed.toString() === pledgeValue;
    return statusMatch && pledgeMatch;
  });
  
  renderCandidatesList();
}

function editCandidate(name) {
  showMessage(`Edit functionality for ${name} would be implemented here.`, 'info');
}

// Compliance Monitoring
function initializeCompliance() {
  createMaterialsChart();
}

function createMaterialsChart() {
  const ctx = document.getElementById('materialsChart');
  if (!ctx || typeof Chart === 'undefined') return;
  
  new Chart(ctx, {
    type: 'line',
    data: {
      labels: appData.candidates.map(c => c.name.split(' ')[0]),
      datasets: [{
        label: 'Campaign Materials Count',
        data: appData.candidates.map(c => c.materials_count),
        borderColor: '#1FB8CD',
        backgroundColor: 'rgba(31, 184, 205, 0.1)',
        borderWidth: 2,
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
          beginAtZero: true,
          ticks: {
            stepSize: 1
          }
        }
      }
    }
  });
}

function populateViolationCandidates() {
  const select = document.getElementById('violationCandidate');
  if (!select) return;
  
  const options = appData.candidates.map(candidate => 
    `<option value="${candidate.name}">${candidate.name}</option>`
  ).join('');
  
  select.innerHTML = '<option value="">Select candidate...</option>' + options;
}

// Community Engagement
function initializeCommunity() {
  renderEventsList();
}

function renderEventsList() {
  const container = document.getElementById('eventsList');
  if (!container) return;
  
  const eventsHTML = appData.events.map(event => `
    <div class="event-item">
      <div class="event-title">${event.title}</div>
      <div class="event-details">
        <div>📅 ${formatDate(event.date)} at ${event.time}</div>
        <div>📍 ${event.location}</div>
        <div>👥 ${event.attendance ? `${event.attendance} attendees` : 'TBD'}</div>
      </div>
    </div>
  `).join('');
  
  container.innerHTML = eventsHTML;
}

// Evaluation Tools
function initializeEvaluation() {
  // Set default dates for report generation
  const today = new Date();
  const monthAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);
  
  const startDateEl = document.getElementById('reportStartDate');
  const endDateEl = document.getElementById('reportEndDate');
  
  if (startDateEl) startDateEl.value = monthAgo.toISOString().split('T')[0];
  if (endDateEl) endDateEl.value = today.toISOString().split('T')[0];
}

// Form handling
function initializeForms() {
  // Violation form
  const violationForm = document.getElementById('violationForm');
  if (violationForm) {
    violationForm.addEventListener('submit', handleViolationSubmit);
  }
  
  // Feedback form
  const feedbackForm = document.getElementById('feedbackForm');
  if (feedbackForm) {
    feedbackForm.addEventListener('submit', handleFeedbackSubmit);
  }
  
  // Report form
  const reportForm = document.getElementById('reportForm');
  if (reportForm) {
    reportForm.addEventListener('submit', handleReportSubmit);
  }
  
  // Add candidate form
  const addCandidateForm = document.getElementById('addCandidateForm');
  if (addCandidateForm) {
    addCandidateForm.addEventListener('submit', handleAddCandidateSubmit);
  }
  
  // Add event form
  const addEventForm = document.getElementById('addEventForm');
  if (addEventForm) {
    addEventForm.addEventListener('submit', handleAddEventSubmit);
  }
}

function handleViolationSubmit(e) {
  e.preventDefault();
  
  const formData = {
    candidate: document.getElementById('violationCandidate').value,
    type: document.getElementById('violationType').value,
    description: document.getElementById('violationDescription').value,
    evidence: document.getElementById('violationEvidence').files[0]
  };
  
  if (formData.candidate && formData.type && formData.description) {
    showMessage('Violation report submitted successfully!', 'success');
    document.getElementById('violationForm').reset();
  } else {
    showMessage('Please fill in all required fields.', 'error');
  }
}

function handleFeedbackSubmit(e) {
  e.preventDefault();
  
  const formData = {
    topic: document.getElementById('feedbackTopic').value,
    rating: document.getElementById('feedbackRating').value,
    comments: document.getElementById('feedbackComments').value
  };
  
  if (formData.topic && formData.rating) {
    showMessage('Feedback submitted successfully!', 'success');
    document.getElementById('feedbackForm').reset();
  } else {
    showMessage('Please fill in all required fields.', 'error');
  }
}

function handleReportSubmit(e) {
  e.preventDefault();
  
  const reportType = document.getElementById('reportType').value;
  const startDate = document.getElementById('reportStartDate').value;
  const endDate = document.getElementById('reportEndDate').value;
  
  if (reportType && startDate && endDate) {
    showMessage(`${reportType.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())} report generated successfully!`, 'success');
    
    // Simulate report download
    setTimeout(() => {
      const link = document.createElement('a');
      link.download = `${reportType}-report-${startDate}-to-${endDate}.pdf`;
      link.href = 'data:text/plain;charset=utf-8,Report content would be generated here';
      link.click();
    }, 1000);
  } else {
    showMessage('Please fill in all required fields.', 'error');
  }
}

function handleAddCandidateSubmit(e) {
  e.preventDefault();
  
  const newCandidate = {
    name: document.getElementById('candidateName').value,
    office: document.getElementById('candidateOffice').value,
    party: document.getElementById('candidateParty').value,
    status: document.getElementById('candidateStatus').value,
    pledge_signed: false,
    materials_count: 0,
    forums_attended: 0,
    last_contact: new Date().toISOString().split('T')[0]
  };
  
  if (newCandidate.name && newCandidate.office && newCandidate.party && newCandidate.status) {
    appData.candidates.push(newCandidate);
    appData.metrics.total_candidates++;
    
    // Update displays
    filteredCandidates = [...appData.candidates];
    renderCandidatesList();
    populateViolationCandidates();
    
    hideModal('addCandidateModal');
    showMessage(`${newCandidate.name} added successfully!`, 'success');
    document.getElementById('addCandidateForm').reset();
  } else {
    showMessage('Please fill in all required fields.', 'error');
  }
}

function handleAddEventSubmit(e) {
  e.preventDefault();
  
  const newEvent = {
    title: document.getElementById('eventTitle').value,
    date: document.getElementById('eventDate').value,
    time: document.getElementById('eventTime').value,
    location: document.getElementById('eventLocation').value,
    attendance: null
  };
  
  if (newEvent.title && newEvent.date && newEvent.time && newEvent.location) {
    appData.events.push(newEvent);
    renderEventsList();
    
    hideModal('addEventModal');
    showMessage(`Event "${newEvent.title}" added successfully!`, 'success');
    document.getElementById('addEventForm').reset();
  } else {
    showMessage('Please fill in all required fields.', 'error');
  }
}

// Modal handling
function showModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('hidden');
    
    // Focus on first input
    const firstInput = modal.querySelector('input, select, textarea');
    if (firstInput) {
      firstInput.focus();
    }
  }
}

function hideModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('hidden');
  }
}

function showAddCandidateModal() {
  showModal('addCandidateModal');
}

function showAddEventModal() {
  showModal('addEventModal');
}

// Close modal when clicking outside
document.addEventListener('click', function(e) {
  if (e.target.classList.contains('modal')) {
    hideModal(e.target.id);
  }
});

// Close modal with Escape key
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal').forEach(modal => {
      if (!modal.classList.contains('hidden')) {
        hideModal(modal.id);
      }
    });
  }
});

// Utility functions
function formatDate(dateString) {
  const date = new Date(dateString);
  const today = new Date();
  const diffTime = today.getTime() - date.getTime();
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  
  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays} days ago`;
  
  return date.toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric' 
  });
}

function showMessage(text, type = 'info') {
  // Create message element
  const message = document.createElement('div');
  message.className = `message message--${type}`;
  message.textContent = text;
  
  // Insert at top of current section
  const currentSectionEl = document.getElementById(currentSection);
  if (currentSectionEl) {
    const container = currentSectionEl.querySelector('.container');
    if (container) {
      container.insertBefore(message, container.firstChild);
    }
  }
  
  // Auto-hide after 5 seconds
  setTimeout(() => {
    if (message.parentNode) {
      message.remove();
    }
  }, 5000);
  
  // Scroll to top to show message
  if (currentSectionEl) {
    currentSectionEl.scrollIntoView({ behavior: 'smooth' });
  }
}