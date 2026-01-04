// Space Cloud - Main Application Script

// Mock Data Structure
const mockData = {
    astronauts: [
        {
            id: 'astro-001',
            firstName: 'Alexander',
            lastName: 'Chen',
            email: 'alex.chen@example.com',
            status: 'cleared',
            flightDate: '2024-06-15',
            depositPaid: true,
            clearanceProgress: 100,
            preferences: {
                dietary: 'Vegetarian',
                specialRequests: 'Window seat preferred'
            },
            communications: [
                { date: '2024-01-15', type: 'Email', subject: 'Welcome to Space Cloud', author: 'Dr. Eva Rostova' },
                { date: '2024-02-01', type: 'Call', subject: 'Medical Pre-Screening', author: 'Marcus Thorne' },
                { date: '2024-02-15', type: 'Note', subject: 'Customer expressed excitement', author: 'Dr. Eva Rostova' }
            ]
        },
        {
            id: 'astro-002',
            firstName: 'Sofia',
            lastName: 'Rodriguez',
            email: 'sofia.rodriguez@example.com',
            status: 'pending',
            flightDate: '2024-07-20',
            depositPaid: true,
            clearanceProgress: 65,
            preferences: {
                dietary: 'Gluten-free',
                specialRequests: 'Early morning training preferred'
            },
            communications: [
                { date: '2024-02-10', type: 'Email', subject: 'Training Schedule', author: 'Dr. Eva Rostova' },
                { date: '2024-02-20', type: 'Note', subject: 'Medical forms pending', author: 'Marcus Thorne' }
            ]
        },
        {
            id: 'astro-003',
            firstName: 'James',
            lastName: 'Mitchell',
            email: 'james.mitchell@example.com',
            status: 'overdue',
            flightDate: '2024-05-10',
            depositPaid: true,
            clearanceProgress: 40,
            preferences: {
                dietary: 'None',
                specialRequests: 'None'
            },
            communications: [
                { date: '2024-01-20', type: 'Email', subject: 'Booking Confirmation', author: 'Isabella Rossi' },
                { date: '2024-02-05', type: 'Call', subject: 'Follow-up on documents', author: 'Marcus Thorne' }
            ]
        },
        {
            id: 'astro-004',
            firstName: 'Emma',
            lastName: 'Thompson',
            email: 'emma.thompson@example.com',
            status: 'cleared',
            flightDate: '2024-06-15',
            depositPaid: true,
            clearanceProgress: 100,
            preferences: {
                dietary: 'Vegan',
                specialRequests: 'Photography equipment clearance needed'
            },
            communications: [
                { date: '2024-01-25', type: 'Email', subject: 'Welcome Package', author: 'Dr. Eva Rostova' },
                { date: '2024-03-01', type: 'Note', subject: 'All clearances complete', author: 'Marcus Thorne' }
            ]
        }
    ],
    clearances: [
        {
            id: 'clear-001',
            astronautId: 'astro-001',
            astronautName: 'Alexander Chen',
            status: 'complete',
            steps: [
                { id: 1, name: 'Medical History Review', owner: 'Dr. Sarah Kim', dueDate: '2024-02-01', status: 'complete', completedDate: '2024-01-28' },
                { id: 2, name: 'Physical Examination', owner: 'Dr. Sarah Kim', dueDate: '2024-02-15', status: 'complete', completedDate: '2024-02-12' },
                { id: 3, name: 'Psychological Assessment', owner: 'Dr. Michael Park', dueDate: '2024-03-01', status: 'complete', completedDate: '2024-02-25' },
                { id: 4, name: 'Fitness Test', owner: 'Trainer John Doe', dueDate: '2024-03-15', status: 'complete', completedDate: '2024-03-10' },
                { id: 5, name: 'Final Medical Clearance', owner: 'Marcus Thorne', dueDate: '2024-04-01', status: 'complete', completedDate: '2024-03-28' }
            ]
        },
        {
            id: 'clear-002',
            astronautId: 'astro-002',
            astronautName: 'Sofia Rodriguez',
            status: 'in-progress',
            steps: [
                { id: 1, name: 'Medical History Review', owner: 'Dr. Sarah Kim', dueDate: '2024-02-15', status: 'complete', completedDate: '2024-02-10' },
                { id: 2, name: 'Physical Examination', owner: 'Dr. Sarah Kim', dueDate: '2024-03-01', status: 'complete', completedDate: '2024-02-28' },
                { id: 3, name: 'Psychological Assessment', owner: 'Dr. Michael Park', dueDate: '2024-03-15', status: 'in-progress', completedDate: null },
                { id: 4, name: 'Fitness Test', owner: 'Trainer John Doe', dueDate: '2024-04-01', status: 'pending', completedDate: null },
                { id: 5, name: 'Final Medical Clearance', owner: 'Marcus Thorne', dueDate: '2024-04-15', status: 'pending', completedDate: null }
            ]
        },
        {
            id: 'clear-003',
            astronautId: 'astro-003',
            astronautName: 'James Mitchell',
            status: 'overdue',
            steps: [
                { id: 1, name: 'Medical History Review', owner: 'Dr. Sarah Kim', dueDate: '2024-01-15', status: 'complete', completedDate: '2024-01-10' },
                { id: 2, name: 'Physical Examination', owner: 'Dr. Sarah Kim', dueDate: '2024-02-01', status: 'complete', completedDate: '2024-01-28' },
                { id: 3, name: 'Psychological Assessment', owner: 'Dr. Michael Park', dueDate: '2024-02-15', status: 'overdue', completedDate: null },
                { id: 4, name: 'Fitness Test', owner: 'Trainer John Doe', dueDate: '2024-03-01', status: 'pending', completedDate: null },
                { id: 5, name: 'Final Medical Clearance', owner: 'Marcus Thorne', dueDate: '2024-03-15', status: 'pending', completedDate: null }
            ]
        }
    ],
    pipeline: [
        { id: 'pipe-001', name: 'Michael Anderson', email: 'm.anderson@example.com', stage: 'waitlisted', value: 250000, notes: 'Interested in Q3 2024' },
        { id: 'pipe-002', name: 'Linda Chang', email: 'l.chang@example.com', stage: 'invitation-to-apply', value: 250000, notes: 'High priority prospect' },
        { id: 'pipe-003', name: 'Robert Williams', email: 'r.williams@example.com', stage: 'medical-pre-screen', value: 250000, notes: 'Medical forms submitted' },
        { id: 'pipe-004', name: 'Sarah Johnson', email: 's.johnson@example.com', stage: 'deposit-paid', value: 250000, notes: 'Deposit received' },
        { id: 'pipe-005', name: 'David Lee', email: 'd.lee@example.com', stage: 'cleared', value: 250000, notes: 'Ready for assignment' }
    ],
    flights: [
        {
            id: 'flight-001',
            missionName: 'Stellar Voyage Alpha',
            date: '2024-06-15',
            status: 'confirmed',
            seats: [
                { id: 1, status: 'booked', astronautId: 'astro-001', astronautName: 'Alexander Chen' },
                { id: 2, status: 'booked', astronautId: 'astro-004', astronautName: 'Emma Thompson' },
                { id: 3, status: 'reserved', astronautId: null, astronautName: null },
                { id: 4, status: 'reserved', astronautId: null, astronautName: null },
                { id: 5, status: 'available', astronautId: null, astronautName: null },
                { id: 6, status: 'available', astronautId: null, astronautName: null },
                { id: 7, status: 'available', astronautId: null, astronautName: null },
                { id: 8, status: 'available', astronautId: null, astronautName: null }
            ]
        },
        {
            id: 'flight-002',
            missionName: 'Cosmic Explorer Beta',
            date: '2024-07-20',
            status: 'scheduled',
            seats: [
                { id: 1, status: 'reserved', astronautId: 'astro-002', astronautName: 'Sofia Rodriguez' },
                { id: 2, status: 'available', astronautId: null, astronautName: null },
                { id: 3, status: 'available', astronautId: null, astronautName: null },
                { id: 4, status: 'available', astronautId: null, astronautName: null },
                { id: 5, status: 'available', astronautId: null, astronautName: null },
                { id: 6, status: 'available', astronautId: null, astronautName: null },
                { id: 7, status: 'available', astronautId: null, astronautName: null },
                { id: 8, status: 'available', astronautId: null, astronautName: null }
            ]
        }
    ],
    waitlist: [
        { id: 'wait-001', name: 'Jennifer Martinez', email: 'j.martinez@example.com', preferredWindow: 'Q3 2024', interestLevel: 'High', notes: 'Follow up in March' },
        { id: 'wait-002', name: 'Christopher Brown', email: 'c.brown@example.com', preferredWindow: 'Q4 2024', interestLevel: 'Medium', notes: 'Waiting for budget approval' },
        { id: 'wait-003', name: 'Amanda White', email: 'a.white@example.com', preferredWindow: 'Q1 2024', interestLevel: 'High', notes: 'VIP referral' },
        { id: 'wait-004', name: 'Thomas Davis', email: 't.davis@example.com', preferredWindow: 'Q2 2024', interestLevel: 'Low', notes: 'Needs more information' }
    ],
    itineraries: {
        'astro-001': [
            { id: 1, date: '2024-04-15', type: 'training', title: 'Space Flight Training Day 1', description: 'Introduction to zero-gravity environment', time: '09:00' },
            { id: 2, date: '2024-04-22', type: 'training', title: 'Space Flight Training Day 2', description: 'Emergency procedures training', time: '09:00' },
            { id: 3, date: '2024-05-01', type: 'medical', title: 'Final Medical Checkup', description: 'Pre-flight medical examination', time: '14:00' },
            { id: 4, date: '2024-06-14', type: 'flight', title: 'Pre-Flight Briefing', description: 'Final mission briefing and preparation', time: '18:00' },
            { id: 5, date: '2024-06-15', type: 'flight', title: 'Launch Day', description: 'Stellar Voyage Alpha Mission', time: '06:00' }
        ],
        'astro-002': [
            { id: 1, date: '2024-05-05', type: 'training', title: 'Space Flight Training Day 1', description: 'Introduction session', time: '09:00' },
            { id: 2, date: '2024-05-20', type: 'medical', title: 'Psychological Assessment', description: 'Complete assessment', time: '10:00' },
            { id: 3, date: '2024-06-10', type: 'training', title: 'Fitness Test', description: 'Physical fitness evaluation', time: '14:00' }
        ]
    },
    reminders: [
        { id: 'rem-001', astronautId: 'astro-003', astronautName: 'James Mitchell', task: 'Psychological Assessment', dueDate: '2024-02-15', status: 'overdue', priority: 'high' },
        { id: 'rem-002', astronautId: 'astro-002', astronautName: 'Sofia Rodriguez', task: 'Psychological Assessment', dueDate: '2024-03-15', status: 'upcoming', priority: 'medium' },
        { id: 'rem-003', astronautId: 'astro-002', astronautName: 'Sofia Rodriguez', task: 'Fitness Test', dueDate: '2024-04-01', status: 'upcoming', priority: 'medium' }
    ]
};

// Initialize Data from localStorage or use mock data
function initializeData() {
    const stored = localStorage.getItem('spaceCloudData');
    if (stored) {
        return JSON.parse(stored);
    }
    localStorage.setItem('spaceCloudData', JSON.stringify(mockData));
    return mockData;
}

// Save data to localStorage
function saveData() {
    localStorage.setItem('spaceCloudData', JSON.stringify(mockData));
}

// Get current data
let data = initializeData();

// Navigation System
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    const mainNav = document.querySelector('.main-nav');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const view = link.getAttribute('data-view');
            showView(view);
            
            // Update active state
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            
            // Close mobile menu
            if (mainNav) {
                mainNav.classList.remove('active');
            }
        });
    });
    
    const mobileOverlay = document.getElementById('mobile-overlay');
    
    if (mobileToggle && mainNav) {
        mobileToggle.addEventListener('click', () => {
            mainNav.classList.toggle('active');
            if (mobileOverlay) {
                mobileOverlay.classList.toggle('active');
            }
        });
    }
    
    // Close sidebar when clicking overlay
    if (mobileOverlay && mainNav) {
        mobileOverlay.addEventListener('click', () => {
            mainNav.classList.remove('active');
            mobileOverlay.classList.remove('active');
        });
    }
    
    // Quick access cards
    document.querySelectorAll('.quick-card').forEach(card => {
        card.addEventListener('click', (e) => {
            e.preventDefault();
            const view = card.getAttribute('data-view');
            showView(view);
            document.querySelector(`[data-view="${view}"]`).classList.add('active');
        });
    });
}

// Show specific view
function showView(viewName) {
    const views = document.querySelectorAll('.view');
    views.forEach(view => view.classList.remove('active'));
    
    const targetView = document.getElementById(viewName);
    if (targetView) {
        targetView.classList.add('active');
        window.scrollTo(0, 0);
        
        // Load view-specific content
        switch(viewName) {
            case 'dashboard':
                loadDashboard();
                break;
            case 'astronaut-record':
                loadAstronautRecords();
                break;
            case 'clearance-tracker':
                loadClearanceTracker();
                break;
            case 'sales-pipeline':
                loadSalesPipeline();
                break;
            case 'flight-manifest':
                loadFlightManifest();
                break;
            case 'itinerary':
                loadItineraryBuilder();
                break;
            case 'waitlist':
                loadWaitlist();
                break;
            case 'client-portal':
                loadClientPortal();
                break;
        }
    }
}

// Dashboard Functions
function loadDashboard() {
    updateStatistics();
    loadWatchdogAlerts();
    loadJourneySynthesizer();
    loadReminders();
}

function updateStatistics() {
    const activeAstronauts = data.astronauts.filter(a => a.status === 'cleared' || a.status === 'pending').length;
    const cleared = data.astronauts.filter(a => a.status === 'cleared').length;
    const pending = data.clearances.filter(c => c.status === 'in-progress' || c.status === 'pending').length;
    const pipelineValue = data.pipeline.reduce((sum, p) => sum + p.value, 0);
    
    document.getElementById('stat-astronauts').textContent = activeAstronauts;
    document.getElementById('stat-cleared').textContent = cleared;
    document.getElementById('stat-pending').textContent = pending;
    document.getElementById('stat-pipeline').textContent = `$${pipelineValue.toLocaleString()}`;
}

function loadWatchdogAlerts() {
    const alertsContainer = document.getElementById('watchdog-alerts');
    alertsContainer.innerHTML = '';
    
    // Generate dynamic alerts
    const alerts = [
        {
            type: 'error',
            severity: 'high',
            title: 'Missing Signature Detected',
            description: 'James Mitchell\'s Psychological Assessment form is missing required signature.',
            time: '2 minutes ago',
            astronautId: 'astro-003'
        },
        {
            type: 'warning',
            severity: 'medium',
            title: 'Data Inconsistency Found',
            description: 'Sofia Rodriguez\'s medical examination date doesn\'t match the clearance workflow timeline.',
            time: '15 minutes ago',
            astronautId: 'astro-002'
        },
        {
            type: 'info',
            severity: 'low',
            title: 'Potential Bottleneck Predicted',
            description: '3 clearances approaching their Psychological Assessment deadline in the next 7 days.',
            time: '1 hour ago',
            astronautId: null
        }
    ];
    
    alerts.forEach(alert => {
        const alertEl = document.createElement('div');
        alertEl.className = `alert-item ${alert.type}`;
        alertEl.innerHTML = `
            <div class="alert-content">
                <div class="alert-title">${alert.title}</div>
                <div class="alert-description">${alert.description}</div>
                <div class="alert-time">${alert.time}</div>
            </div>
            <span class="alert-severity ${alert.severity}">${alert.severity.toUpperCase()}</span>
        `;
        if (alert.astronautId) {
            alertEl.addEventListener('click', () => {
                showView('astronaut-record');
                setTimeout(() => showAstronautDetail(alert.astronautId), 100);
            });
            alertEl.style.cursor = 'pointer';
        }
        alertsContainer.appendChild(alertEl);
    });
    
    // Simulate AI updates
    setTimeout(loadWatchdogAlerts, 30000); // Refresh every 30 seconds
}

function loadJourneySynthesizer() {
    const briefingContainer = document.getElementById('synthesizer-briefing');
    briefingContainer.innerHTML = '';
    
    const today = new Date();
    const recentCommunications = data.astronauts
        .flatMap(a => a.communications.map(c => ({ ...c, astronaut: a.firstName + ' ' + a.lastName })))
        .sort((a, b) => new Date(b.date) - new Date(a.date))
        .slice(0, 3);
    
    const briefing = {
        communications: recentCommunications,
        progress: [
            'Alexander Chen completed all clearance steps ahead of schedule',
            'Sofia Rodriguez is 65% through medical clearance process',
            '2 astronauts cleared for June 15th flight'
        ],
        opportunities: [
            {
                title: 'Surprise & Delight Opportunity',
                description: 'Emma Thompson mentioned interest in photography. Consider arranging a special pre-flight photo session with the mission vehicle.',
                astronaut: 'Emma Thompson'
            },
            {
                title: 'Follow-up Recommended',
                description: 'James Mitchell\'s clearance is overdue. Recommend immediate outreach to understand and resolve blockers.',
                astronaut: 'James Mitchell'
            }
        ]
    };
    
    const commSection = document.createElement('div');
    commSection.className = 'briefing-section';
    commSection.innerHTML = `
        <h3>Recent Communications (${briefing.communications.length})</h3>
        ${briefing.communications.map(c => 
            `<p><strong>${c.astronaut}</strong>: ${c.type} - ${c.subject} (${c.date})</p>`
        ).join('')}
    `;
    briefingContainer.appendChild(commSection);
    
    const progressSection = document.createElement('div');
    progressSection.className = 'briefing-section';
    progressSection.innerHTML = `
        <h3>Progress Highlights</h3>
        ${briefing.progress.map(p => `<p>${p}</p>`).join('')}
    `;
    briefingContainer.appendChild(progressSection);
    
    briefing.opportunities.forEach(opp => {
        const oppCard = document.createElement('div');
        oppCard.className = 'opportunity-card';
        oppCard.innerHTML = `
            <h4>${opp.title}</h4>
            <p><strong>${opp.astronaut}:</strong> ${opp.description}</p>
        `;
        briefingContainer.appendChild(oppCard);
    });
}

function loadReminders() {
    const remindersContainer = document.getElementById('reminders-list');
    remindersContainer.innerHTML = '';
    
    data.reminders.forEach(reminder => {
        const reminderEl = document.createElement('div');
        reminderEl.className = `reminder-item ${reminder.status}`;
        reminderEl.innerHTML = `
            <div class="reminder-content">
                <h4>${reminder.task}</h4>
                <p>Astronaut: ${reminder.astronautName}</p>
            </div>
            <div class="reminder-date">
                Due: ${new Date(reminder.dueDate).toLocaleDateString()}
            </div>
        `;
        remindersContainer.appendChild(reminderEl);
    });
}

// Astronaut Records Functions
function loadAstronautRecords() {
    const listContainer = document.getElementById('astronaut-list');
    listContainer.innerHTML = '';
    
    data.astronauts.forEach(astronaut => {
        const card = document.createElement('div');
        card.className = 'astronaut-card';
        card.addEventListener('click', () => showAstronautDetail(astronaut.id));
        
        const initials = `${astronaut.firstName[0]}${astronaut.lastName[0]}`;
        const statusClass = astronaut.status === 'cleared' ? 'cleared' : astronaut.status === 'overdue' ? 'overdue' : 'pending';
        
        card.innerHTML = `
            <div class="astronaut-header">
                <div class="astronaut-avatar">${initials}</div>
                <div class="astronaut-info">
                    <h3>${astronaut.firstName} ${astronaut.lastName}</h3>
                    <p>${astronaut.email}</p>
                    <span class="status-badge ${statusClass}">${astronaut.status}</span>
                </div>
            </div>
            <div style="margin-top: 1rem;">
                <p style="color: var(--text-secondary); font-size: 0.9rem;">
                    Flight: ${new Date(astronaut.flightDate).toLocaleDateString()}
                </p>
                <div style="margin-top: 0.5rem;">
                    <p style="color: var(--text-secondary); font-size: 0.85rem;">Clearance Progress</p>
                    <div style="background: var(--bg-secondary); height: 8px; border-radius: 4px; margin-top: 0.25rem;">
                        <div style="background: linear-gradient(135deg, var(--primary-color), var(--secondary-color)); height: 100%; width: ${astronaut.clearanceProgress}%; border-radius: 4px; transition: width 0.3s ease;"></div>
                    </div>
                </div>
            </div>
        `;
        listContainer.appendChild(card);
    });
}

function showAstronautDetail(astronautId) {
    const astronaut = data.astronauts.find(a => a.id === astronautId);
    if (!astronaut) return;
    
    const modal = document.getElementById('astronaut-detail-modal');
    const content = document.getElementById('astronaut-detail-content');
    
    const initials = `${astronaut.firstName[0]}${astronaut.lastName[0]}`;
    const statusClass = astronaut.status === 'cleared' ? 'cleared' : astronaut.status === 'overdue' ? 'overdue' : 'pending';
    
    content.innerHTML = `
        <div class="astronaut-header" style="margin-bottom: 2rem;">
            <div class="astronaut-avatar" style="width: 80px; height: 80px; font-size: 2rem;">${initials}</div>
            <div class="astronaut-info">
                <h2>${astronaut.firstName} ${astronaut.lastName}</h2>
                <p>${astronaut.email}</p>
                <span class="status-badge ${statusClass}">${astronaut.status}</span>
            </div>
        </div>
        
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin-bottom: 2rem;">
            <div style="background: var(--bg-secondary); padding: 1rem; border-radius: 0.5rem;">
                <p style="color: var(--text-secondary); font-size: 0.9rem;">Flight Date</p>
                <p style="font-size: 1.2rem; font-weight: 600;">${new Date(astronaut.flightDate).toLocaleDateString()}</p>
            </div>
            <div style="background: var(--bg-secondary); padding: 1rem; border-radius: 0.5rem;">
                <p style="color: var(--text-secondary); font-size: 0.9rem;">Deposit Status</p>
                <p style="font-size: 1.2rem; font-weight: 600;">${astronaut.depositPaid ? 'Paid' : 'Pending'}</p>
            </div>
            <div style="background: var(--bg-secondary); padding: 1rem; border-radius: 0.5rem;">
                <p style="color: var(--text-secondary); font-size: 0.9rem;">Clearance Progress</p>
                <p style="font-size: 1.2rem; font-weight: 600;">${astronaut.clearanceProgress}%</p>
            </div>
        </div>
        
        <div style="margin-bottom: 2rem;">
            <h3 style="margin-bottom: 1rem;">Journey Timeline</h3>
            <div class="itinerary-timeline">
                ${(data.itineraries[astronautId] || []).map(item => `
                    <div class="timeline-item ${item.type}">
                        <div class="timeline-dot"></div>
                        <div class="timeline-content">
                            <h4>${item.title}</h4>
                            <p>${new Date(item.date).toLocaleDateString()} at ${item.time}</p>
                            <p style="margin-top: 0.5rem;">${item.description}</p>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
        
        <div style="margin-bottom: 2rem;">
            <h3 style="margin-bottom: 1rem;">Personal Preferences</h3>
            <div style="background: var(--bg-secondary); padding: 1rem; border-radius: 0.5rem;">
                <p><strong>Dietary:</strong> ${astronaut.preferences.dietary}</p>
                <p style="margin-top: 0.5rem;"><strong>Special Requests:</strong> ${astronaut.preferences.specialRequests}</p>
            </div>
        </div>
        
        <div>
            <h3 style="margin-bottom: 1rem;">Communication History</h3>
            <div style="display: flex; flex-direction: column; gap: 1rem;">
                ${astronaut.communications.map(comm => `
                    <div style="background: var(--bg-secondary); padding: 1rem; border-radius: 0.5rem; border-left: 3px solid var(--primary-color);">
                        <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                            <strong>${comm.type}</strong>
                            <span style="color: var(--text-muted); font-size: 0.85rem;">${comm.date}</span>
                        </div>
                        <p style="color: var(--text-secondary);">${comm.subject}</p>
                        <p style="color: var(--text-muted); font-size: 0.85rem; margin-top: 0.25rem;">By: ${comm.author}</p>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
    
    modal.classList.add('active');
    
    // Close modal handlers
    modal.querySelector('.modal-close').addEventListener('click', () => {
        modal.classList.remove('active');
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });
}

// Clearance Tracker Functions
function loadClearanceTracker() {
    const filter = document.getElementById('clearance-filter')?.value || 'all';
    const listContainer = document.getElementById('clearance-list');
    listContainer.innerHTML = '';
    
    let filteredClearances = data.clearances;
    if (filter !== 'all') {
        filteredClearances = data.clearances.filter(c => c.status === filter);
    }
    
    filteredClearances.forEach(clearance => {
        const card = document.createElement('div');
        card.className = 'clearance-card';
        
        const progress = clearance.steps.filter(s => s.status === 'complete').length;
        const total = clearance.steps.length;
        const progressPercent = (progress / total) * 100;
        
        card.innerHTML = `
            <div class="clearance-header">
                <div>
                    <h3 style="color: var(--text-primary); margin-bottom: 0.5rem;">${clearance.astronautName}</h3>
                    <p style="color: var(--text-secondary);">${progress} of ${total} steps complete</p>
                </div>
                <span class="status-badge ${clearance.status === 'complete' ? 'cleared' : clearance.status === 'overdue' ? 'overdue' : 'pending'}">${clearance.status}</span>
            </div>
            <div style="background: var(--bg-secondary); height: 8px; border-radius: 4px; margin-bottom: 1.5rem;">
                <div style="background: linear-gradient(135deg, var(--primary-color), var(--secondary-color)); height: 100%; width: ${progressPercent}%; border-radius: 4px; transition: width 0.3s ease;"></div>
            </div>
            <div class="clearance-workflow">
                ${clearance.steps.map(step => {
                    const stepClass = step.status === 'complete' ? 'complete' : 
                                     step.status === 'overdue' ? 'overdue' : 
                                     step.status === 'in-progress' ? 'current' : 'pending';
                    const checkmark = step.status === 'complete' ? '✓' : step.id;
                    return `
                        <div class="workflow-step ${stepClass}">
                            <div class="step-indicator">${checkmark}</div>
                            <div class="step-content">
                                <div class="step-title">${step.name}</div>
                                <div class="step-meta">
                                    <span>Owner: ${step.owner}</span>
                                    <span>Due: ${new Date(step.dueDate).toLocaleDateString()}</span>
                                    ${step.completedDate ? `<span>Completed: ${new Date(step.completedDate).toLocaleDateString()}</span>` : ''}
                                </div>
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
            <div class="audit-trail">
                <h4 style="margin-bottom: 0.5rem; color: var(--text-primary);">Audit Trail</h4>
                ${clearance.steps.filter(s => s.status === 'complete').map(step => `
                    <div class="audit-item">
                        <span>${step.name}</span>
                        <span>Completed by ${step.owner} on ${new Date(step.completedDate).toLocaleDateString()}</span>
                    </div>
                `).join('')}
            </div>
            <button class="btn-secondary" style="margin-top: 1rem; width: 100%;" onclick="generateAuditReport('${clearance.id}')">Generate Audit Report</button>
        `;
        listContainer.appendChild(card);
    });
    
    // Add filter change handler
    const filterSelect = document.getElementById('clearance-filter');
    if (filterSelect) {
        filterSelect.onchange = loadClearanceTracker;
    }
}

function generateAuditReport(clearanceId) {
    const clearance = data.clearances.find(c => c.id === clearanceId);
    if (!clearance) return;
    
    const astronaut = data.astronauts.find(a => a.id === clearance.astronautId);
    const modal = document.getElementById('audit-modal');
    const content = document.getElementById('audit-report-content');
    
    content.innerHTML = `
        <div class="audit-report">
            <h3>Compliance & Safety Audit Report</h3>
            <div class="audit-report-section">
                <h4>Astronaut Information</h4>
                <p><strong>Name:</strong> ${clearance.astronautName}</p>
                <p><strong>Email:</strong> ${astronaut?.email || 'N/A'}</p>
                <p><strong>Report Generated:</strong> ${new Date().toLocaleString()}</p>
            </div>
            <div class="audit-report-section">
                <h4>Medical Clearance Workflow Summary</h4>
                <p><strong>Status:</strong> ${clearance.status.toUpperCase()}</p>
                <p><strong>Completion Rate:</strong> ${clearance.steps.filter(s => s.status === 'complete').length} of ${clearance.steps.length} steps completed</p>
            </div>
            <div class="audit-report-section">
                <h4>Completed Steps</h4>
                ${clearance.steps.filter(s => s.status === 'complete').map(step => `
                    <p><strong>${step.name}</strong><br>
                    Owner: ${step.owner}<br>
                    Completed: ${new Date(step.completedDate).toLocaleString()}<br>
                    Original Due Date: ${new Date(step.dueDate).toLocaleDateString()}</p>
                `).join('')}
            </div>
            <div class="audit-report-section">
                <h4>Pending Steps</h4>
                ${clearance.steps.filter(s => s.status !== 'complete').map(step => `
                    <p><strong>${step.name}</strong><br>
                    Owner: ${step.owner}<br>
                    Due Date: ${new Date(step.dueDate).toLocaleDateString()}<br>
                    Status: ${step.status.toUpperCase()}</p>
                `).join('')}
            </div>
            <div class="audit-report-section">
                <h4>Compliance Verification</h4>
                <p>This report confirms that all completed steps have been properly documented and approved by authorized personnel. All timestamps are recorded and cannot be altered.</p>
            </div>
        </div>
    `;
    
    modal.classList.add('active');
    
    document.getElementById('export-pdf-btn').addEventListener('click', () => {
        alert('PDF export functionality would be implemented here. This report would be saved in a secure, non-editable format.');
    });
    
    document.getElementById('close-audit-btn').addEventListener('click', () => {
        modal.classList.remove('active');
    });
    
    modal.querySelector('.modal-close').addEventListener('click', () => {
        modal.classList.remove('active');
    });
}

// Make generateAuditReport available globally
window.generateAuditReport = generateAuditReport;

// Sales Pipeline Functions
function loadSalesPipeline() {
    const boardContainer = document.getElementById('pipeline-board');
    const stages = ['waitlisted', 'invitation-to-apply', 'medical-pre-screen', 'deposit-paid', 'cleared', 'active-astronaut'];
    const stageLabels = {
        'waitlisted': 'Waitlisted',
        'invitation-to-apply': 'Invitation to Apply',
        'medical-pre-screen': 'Medical Pre-Screen',
        'deposit-paid': 'Deposit Paid',
        'cleared': 'Cleared',
        'active-astronaut': 'Active Astronaut'
    };
    
    boardContainer.innerHTML = '';
    
    // Calculate metrics
    const totalValue = data.pipeline.reduce((sum, p) => sum + p.value, 0);
    const clearedCount = data.pipeline.filter(p => p.stage === 'cleared' || p.stage === 'active-astronaut').length;
    const totalCount = data.pipeline.length;
    const conversionRate = totalCount > 0 ? ((clearedCount / totalCount) * 100).toFixed(1) : 0;
    
    document.getElementById('pipeline-value').textContent = `$${totalValue.toLocaleString()}`;
    document.getElementById('conversion-rate').textContent = `${conversionRate}%`;
    
    stages.forEach(stage => {
        const stageItems = data.pipeline.filter(p => p.stage === stage);
        const stageElement = document.createElement('div');
        stageElement.className = 'pipeline-stage';
        stageElement.innerHTML = `
            <div class="stage-header">
                <h3>${stageLabels[stage]}</h3>
                <span class="stage-count">${stageItems.length}</span>
            </div>
            <div class="pipeline-items" data-stage="${stage}">
                ${stageItems.map(item => `
                    <div class="pipeline-item" data-id="${item.id}" draggable="true">
                        <h4>${item.name}</h4>
                        <p>${item.email}</p>
                        <p style="color: var(--primary-color); font-weight: 600; margin-top: 0.5rem;">$${item.value.toLocaleString()}</p>
                        <p style="font-size: 0.85rem; margin-top: 0.25rem;">${item.notes}</p>
                        <button class="btn-secondary" style="width: 100%; margin-top: 0.5rem; font-size: 0.85rem;" onclick="advancePipeline('${item.id}')">Advance Stage</button>
                    </div>
                `).join('')}
            </div>
        `;
        boardContainer.appendChild(stageElement);
    });
}

function advancePipeline(itemId) {
    const item = data.pipeline.find(p => p.id === itemId);
    if (!item) return;
    
    const stages = ['waitlisted', 'invitation-to-apply', 'medical-pre-screen', 'deposit-paid', 'cleared', 'active-astronaut'];
    const currentIndex = stages.indexOf(item.stage);
    if (currentIndex < stages.length - 1) {
        item.stage = stages[currentIndex + 1];
        saveData();
        loadSalesPipeline();
    }
}

window.advancePipeline = advancePipeline;

// Flight Manifest Functions
function loadFlightManifest() {
    const listContainer = document.getElementById('flight-list');
    listContainer.innerHTML = '';
    
    data.flights.forEach(flight => {
        const card = document.createElement('div');
        card.className = 'flight-card';
        
        const bookedCount = flight.seats.filter(s => s.status === 'booked').length;
        const reservedCount = flight.seats.filter(s => s.status === 'reserved').length;
        const availableCount = flight.seats.filter(s => s.status === 'available').length;
        
        card.innerHTML = `
            <div class="flight-header">
                <div class="flight-info">
                    <h3>${flight.missionName}</h3>
                    <p>${new Date(flight.date).toLocaleDateString()}</p>
                    <p style="color: var(--text-secondary); font-size: 0.9rem; margin-top: 0.25rem;">
                        ${bookedCount} Booked | ${reservedCount} Reserved | ${availableCount} Available
                    </p>
                </div>
                <span class="status-badge ${flight.status === 'confirmed' ? 'cleared' : 'pending'}">${flight.status}</span>
            </div>
            <div class="seat-map">
                ${flight.seats.map(seat => {
                    let seatClass = 'available';
                    let seatLabel = `Seat ${seat.id}`;
                    if (seat.status === 'booked') {
                        seatClass = 'booked';
                        seatLabel = seat.astronautName ? seat.astronautName.split(' ').map(n => n[0]).join('') : 'B';
                    } else if (seat.status === 'reserved') {
                        seatClass = 'reserved';
                        seatLabel = 'R';
                    }
                    return `<div class="seat ${seatClass}" title="${seat.astronautName || 'Available'}">${seatLabel}</div>`;
                }).join('')}
            </div>
        `;
        listContainer.appendChild(card);
    });
}

// Itinerary Builder Functions
function loadItineraryBuilder() {
    const selector = document.getElementById('astronaut-selector');
    const container = document.getElementById('itinerary-container');
    
    // Populate selector
    selector.innerHTML = '<option value="">-- Select Astronaut --</option>';
    data.astronauts.forEach(astro => {
        const option = document.createElement('option');
        option.value = astro.id;
        option.textContent = `${astro.firstName} ${astro.lastName}`;
        selector.appendChild(option);
    });
    
    selector.onchange = () => {
        const astronautId = selector.value;
        if (astronautId) {
            displayItinerary(astronautId);
        } else {
            container.innerHTML = '<p style="text-align: center; color: var(--text-secondary); padding: 2rem;">Select an astronaut to view their itinerary</p>';
        }
    };
    
    container.innerHTML = '<p style="text-align: center; color: var(--text-secondary); padding: 2rem;">Select an astronaut to view their itinerary</p>';
}

function displayItinerary(astronautId) {
    const container = document.getElementById('itinerary-container');
    const itinerary = data.itineraries[astronautId] || [];
    const astronaut = data.astronauts.find(a => a.id === astronautId);
    
    if (!astronaut) return;
    
    if (itinerary.length === 0) {
        container.innerHTML = `
            <p style="text-align: center; color: var(--text-secondary); padding: 2rem;">
                No itinerary items found for ${astronaut.firstName} ${astronaut.lastName}
            </p>
        `;
        return;
    }
    
    container.innerHTML = `
        <div style="margin-bottom: 1rem;">
            <h2>Itinerary for ${astronaut.firstName} ${astronaut.lastName}</h2>
        </div>
        <div class="itinerary-timeline">
            ${itinerary.map(item => `
                <div class="timeline-item ${item.type}">
                    <div class="timeline-dot"></div>
                    <div class="timeline-content">
                        <h4>${item.title}</h4>
                        <p>${new Date(item.date).toLocaleDateString()} at ${item.time}</p>
                        <p style="margin-top: 0.5rem;">${item.description}</p>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

// Waitlist Functions
function loadWaitlist() {
    const tbody = document.getElementById('waitlist-tbody');
    const filter = document.getElementById('waitlist-filter')?.value || 'all';
    const search = document.getElementById('waitlist-search')?.value.toLowerCase() || '';
    
    let filtered = data.waitlist;
    
    if (filter !== 'all') {
        filtered = filtered.filter(w => w.preferredWindow.includes(filter.substring(1)));
    }
    
    if (search) {
        filtered = filtered.filter(w => 
            w.name.toLowerCase().includes(search) || 
            w.email.toLowerCase().includes(search) ||
            w.notes.toLowerCase().includes(search)
        );
    }
    
    tbody.innerHTML = filtered.map(item => `
        <tr>
            <td>${item.name}</td>
            <td>${item.email}</td>
            <td>${item.preferredWindow}</td>
            <td><span class="status-badge ${item.interestLevel.toLowerCase() === 'high' ? 'cleared' : item.interestLevel.toLowerCase() === 'medium' ? 'pending' : 'overdue'}">${item.interestLevel}</span></td>
            <td>${item.notes}</td>
            <td>
                <button class="btn-secondary" style="padding: 0.5rem 1rem; font-size: 0.85rem;" onclick="moveToPipeline('${item.id}')">Move to Pipeline</button>
            </td>
        </tr>
    `).join('') || '<tr><td colspan="6" style="text-align: center; padding: 2rem; color: var(--text-secondary);">No waitlist entries found</td></tr>';
    
    // Add event listeners
    const filterSelect = document.getElementById('waitlist-filter');
    const searchInput = document.getElementById('waitlist-search');
    if (filterSelect) filterSelect.onchange = loadWaitlist;
    if (searchInput) searchInput.oninput = loadWaitlist;
}

function moveToPipeline(waitlistId) {
    const item = data.waitlist.find(w => w.id === waitlistId);
    if (!item) return;
    
    // Remove from waitlist and add to pipeline
    data.waitlist = data.waitlist.filter(w => w.id !== waitlistId);
    data.pipeline.push({
        id: 'pipe-' + Date.now(),
        name: item.name,
        email: item.email,
        stage: 'waitlisted',
        value: 250000,
        notes: `Moved from waitlist - ${item.preferredWindow}`
    });
    
    saveData();
    loadWaitlist();
    alert(`${item.name} has been moved to the sales pipeline.`);
}

window.moveToPipeline = moveToPipeline;

// Client Portal Functions
function loadClientPortal() {
    const loginForm = document.getElementById('portal-login-form');
    const loginSection = document.getElementById('portal-login');
    const portalContent = document.getElementById('portal-content');
    
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('portal-email').value;
        
        // Find astronaut by email or use first one as demo
        const astronaut = data.astronauts.find(a => a.email === email) || data.astronauts[0];
        
        loginSection.style.display = 'none';
        portalContent.style.display = 'block';
        
        displayPortalContent(astronaut);
    });
}

function displayPortalContent(astronaut) {
    document.getElementById('portal-customer-name').textContent = `Welcome, ${astronaut.firstName} ${astronaut.lastName}`;
    
    // Timeline
    const timelineContainer = document.getElementById('portal-timeline');
    const itinerary = data.itineraries[astronaut.id] || [];
    timelineContainer.innerHTML = itinerary.map(item => `
        <div class="timeline-content">
            <h4>${item.title}</h4>
            <p>${new Date(item.date).toLocaleDateString()} at ${item.time}</p>
            <p style="margin-top: 0.5rem; font-size: 0.9rem;">${item.description}</p>
        </div>
    `).join('') || '<p style="color: var(--text-secondary);">No timeline items available.</p>';
    
    // Clearance Status
    const clearanceContainer = document.getElementById('portal-clearance');
    const clearance = data.clearances.find(c => c.astronautId === astronaut.id);
    if (clearance) {
        const progress = clearance.steps.filter(s => s.status === 'complete').length;
        const total = clearance.steps.length;
        const progressPercent = (progress / total) * 100;
        clearanceContainer.innerHTML = `
            <div style="background: var(--bg-secondary); padding: 1rem; border-radius: 0.5rem;">
                <p style="margin-bottom: 0.5rem;"><strong>Medical Clearance Status</strong></p>
                <p style="color: var(--text-secondary); margin-bottom: 0.5rem;">${progress} of ${total} steps complete</p>
                <div style="background: var(--bg-card); height: 10px; border-radius: 5px;">
                    <div style="background: linear-gradient(135deg, var(--primary-color), var(--secondary-color)); height: 100%; width: ${progressPercent}%; border-radius: 5px;"></div>
                </div>
                <div style="margin-top: 1rem;">
                    ${clearance.steps.map(step => `
                        <div style="padding: 0.5rem 0; border-bottom: 1px solid var(--border-color);">
                            <p style="font-size: 0.9rem;"><strong>${step.name}</strong></p>
                            <p style="color: var(--text-secondary); font-size: 0.85rem;">Status: ${step.status}</p>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    } else {
        clearanceContainer.innerHTML = '<p style="color: var(--text-secondary);">Clearance information not available.</p>';
    }
    
    // Document Upload
    document.getElementById('upload-btn').addEventListener('click', () => {
        const fileInput = document.getElementById('document-upload');
        if (fileInput.files.length > 0) {
            const uploadedDocs = document.getElementById('uploaded-documents');
            Array.from(fileInput.files).forEach(file => {
                const docDiv = document.createElement('div');
                docDiv.style.cssText = 'background: var(--bg-secondary); padding: 0.75rem; border-radius: 0.5rem; margin-top: 0.5rem;';
                docDiv.innerHTML = `
                    <p style="font-size: 0.9rem;"><strong>${file.name}</strong></p>
                    <p style="color: var(--text-secondary); font-size: 0.85rem;">Uploaded: ${new Date().toLocaleString()}</p>
                `;
                uploadedDocs.appendChild(docDiv);
            });
            alert(`Successfully uploaded ${fileInput.files.length} document(s). This is a demo - documents are not actually saved.`);
            fileInput.value = '';
        }
    });
}

// Certificate Generation
document.getElementById('generate-certificate-btn')?.addEventListener('click', () => {
    alert('Fit for Flight Certificate generation would be implemented here. This would create a secure, non-editable certificate for cleared astronauts.');
});

// Modal Close Handlers
document.querySelectorAll('.modal-close').forEach(closeBtn => {
    closeBtn.addEventListener('click', function() {
        this.closest('.modal').classList.remove('active');
    });
});

document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });
});

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    loadDashboard();
});

// Simulate AI Updates
setInterval(() => {
    if (document.getElementById('watchdog-alerts')) {
        loadWatchdogAlerts();
    }
}, 30000); // Every 30 seconds

setInterval(() => {
    if (document.getElementById('synthesizer-briefing')) {
        loadJourneySynthesizer();
    }
}, 60000); // Every minute

