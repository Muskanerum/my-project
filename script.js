// Blood Donation Services - Interactive Features

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // Initialize tooltips and popovers if using Bootstrap 5
    initializeBootstrapComponents();
    
    // Handle Emergency Request Form
    handleEmergencyRequestForm();
    
    // Handle Donor Registration Form
    handleDonorRegistrationForm();
    
    // Handle Donor Search
    handleDonorSearch();
    
    // Animate elements on scroll
    handleScrollAnimations();
    
    // Auto-refresh emergency requests
    startEmergencyRequestsAutoRefresh();
    
    // Add notification system
    initializeNotificationSystem();
});

// Initialize Bootstrap Components
function initializeBootstrapComponents() {
    // Initialize any tooltips
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
}

// Emergency Request Form Handler
function handleEmergencyRequestForm() {
    const form = document.getElementById('emergencyRequestForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(form);
            
            // Show loading state
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting...';
            submitBtn.disabled = true;
            
            // Simulate API call
            setTimeout(function() {
                // Close modal
                const modal = bootstrap.Modal.getInstance(document.getElementById('emergencyModal'));
                modal.hide();
                
                // Show success notification
                showNotification('Emergency request submitted successfully! We are notifying nearby donors.', 'success');
                
                // Reset form
                form.reset();
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                
                // Add to emergency requests (in real app, this would come from backend)
                addEmergencyRequestToList();
            }, 1500);
        });
    }
}

// Donor Registration Form Handler
function handleDonorRegistrationForm() {
    const form = document.getElementById('donorRegistrationForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(form);
            
            // Validate age
            const age = parseInt(formData.get('age'));
            if (age < 18 || age > 65) {
                showNotification('Donors must be between 18 and 65 years old.', 'warning');
                return;
            }
            
            // Show loading state
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Registering...';
            submitBtn.disabled = true;
            
            // Simulate API call
            setTimeout(function() {
                // Show success notification
                showNotification('Registration successful! Thank you for becoming a life-saver. You will receive a confirmation email shortly.', 'success');
                
                // Reset form
                form.reset();
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                
                // Scroll to top
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }, 2000);
        });
    }
}

// Donor Search Handler
function handleDonorSearch() {
    const searchForm = document.getElementById('donorSearchForm');
    if (searchForm) {
        searchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const bloodType = document.getElementById('bloodType').value;
            const city = document.getElementById('city').value;
            
            // Show loading state
            const resultsContainer = document.getElementById('donorResults');
            resultsContainer.innerHTML = '<div class="col-12 text-center"><i class="fas fa-spinner fa-spin fa-3x text-danger"></i><p class="mt-3">Searching for donors...</p></div>';
            
            // Simulate API call
            setTimeout(function() {
                filterDonors(bloodType, city);
                showNotification(`Found donors matching your criteria!`, 'info');
            }, 1000);
        });
    }
}

// Filter Donors (Simulated)
function filterDonors(bloodType, city) {
    const resultsContainer = document.getElementById('donorResults');
    
    // Sample donor data
    const donors = [
        { name: 'John Doe', bloodType: 'A+', city: 'New York', lastDonation: '3 months ago', available: true },
        { name: 'Emily Smith', bloodType: 'O-', city: 'Los Angeles', lastDonation: '4 months ago', available: true },
        { name: 'David Wilson', bloodType: 'B+', city: 'Chicago', lastDonation: '2 months ago', available: true },
        { name: 'Lisa Anderson', bloodType: 'AB+', city: 'Houston', lastDonation: '5 months ago', available: true },
        { name: 'Michael Brown', bloodType: 'A+', city: 'New York', lastDonation: '1 month ago', available: true },
        { name: 'Sarah Johnson', bloodType: 'O+', city: 'Phoenix', lastDonation: '6 months ago', available: true },
        { name: 'James Davis', bloodType: 'B-', city: 'Chicago', lastDonation: '4 months ago', available: true },
        { name: 'Jennifer Garcia', bloodType: 'AB-', city: 'San Diego', lastDonation: '3 months ago', available: true }
    ];
    
    // Filter donors
    let filteredDonors = donors;
    if (bloodType) {
        filteredDonors = filteredDonors.filter(d => d.bloodType === bloodType);
    }
    if (city) {
        filteredDonors = filteredDonors.filter(d => d.city.toLowerCase().includes(city.toLowerCase()));
    }
    
    // Display results
    if (filteredDonors.length === 0) {
        resultsContainer.innerHTML = `
            <div class="col-12 text-center">
                <i class="fas fa-search fa-3x text-muted mb-3"></i>
                <h4>No donors found</h4>
                <p class="text-muted">Try adjusting your search criteria</p>
            </div>
        `;
        return;
    }
    
    resultsContainer.innerHTML = filteredDonors.map(donor => `
        <div class="col-md-6 col-lg-3 mb-4">
            <div class="card donor-card shadow-sm">
                <div class="card-body text-center">
                    <div class="blood-type-badge">${donor.bloodType}</div>
                    <h5 class="card-title mt-3">${donor.name}</h5>
                    <p class="text-muted mb-2"><i class="fas fa-map-marker-alt"></i> ${donor.city}</p>
                    <p class="text-muted mb-2"><i class="fas fa-calendar"></i> Last Donation: ${donor.lastDonation}</p>
                    <p class="text-success mb-3"><i class="fas fa-check-circle"></i> Available</p>
                    <button class="btn btn-outline-danger btn-sm" onclick="contactDonor('${donor.name}')">
                        <i class="fas fa-envelope"></i> Contact
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Contact Donor
function contactDonor(donorName) {
    showNotification(`Contact request sent to ${donorName}. They will receive a notification.`, 'success');
}

// Add Emergency Request to List (Simulated)
function addEmergencyRequestToList() {
    const container = document.getElementById('emergencyRequests');
    const urgencyLevels = ['danger', 'warning', 'info'];
    const urgencyTexts = ['CRITICAL', 'URGENT', 'NEEDED'];
    const bloodTypes = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'];
    
    const randomIndex = Math.floor(Math.random() * urgencyLevels.length);
    const randomBloodType = bloodTypes[Math.floor(Math.random() * bloodTypes.length)];
    
    const newRequest = `
        <div class="col-md-6 col-lg-4 mb-4">
            <div class="card border-${urgencyLevels[randomIndex]} shadow-sm emergency-card">
                <div class="card-header bg-${urgencyLevels[randomIndex]} text-white">
                    <i class="fas fa-exclamation-circle"></i> ${urgencyTexts[randomIndex]} - ${randomBloodType} Needed
                </div>
                <div class="card-body">
                    <h5 class="card-title">Patient: Emergency Case #${Math.floor(Math.random() * 9000) + 1000}</h5>
                    <p class="mb-2"><i class="fas fa-map-marker-alt text-${urgencyLevels[randomIndex]}"></i> Local Hospital</p>
                    <p class="mb-2"><i class="fas fa-tint text-${urgencyLevels[randomIndex]}"></i> Blood Type: <strong>${randomBloodType}</strong></p>
                    <p class="mb-2"><i class="fas fa-vial text-${urgencyLevels[randomIndex]}"></i> Units Required: <strong>${Math.floor(Math.random() * 3) + 1}</strong></p>
                    <p class="mb-3"><i class="fas fa-clock text-${urgencyLevels[randomIndex]}"></i> <small>Posted: Just now</small></p>
                    <button class="btn btn-${urgencyLevels[randomIndex]} w-100"><i class="fas fa-phone"></i> Contact: +1-234-567-${Math.floor(Math.random() * 9000) + 1000}</button>
                </div>
            </div>
        </div>
    `;
    
    container.insertAdjacentHTML('afterbegin', newRequest);
}

// Notification System
function initializeNotificationSystem() {
    // Create notification container if it doesn't exist
    if (!document.getElementById('notificationContainer')) {
        const container = document.createElement('div');
        container.id = 'notificationContainer';
        container.style.cssText = 'position: fixed; top: 80px; right: 20px; z-index: 9999; max-width: 350px;';
        document.body.appendChild(container);
    }
}

function showNotification(message, type = 'info') {
    const container = document.getElementById('notificationContainer');
    const notification = document.createElement('div');
    
    const bgColors = {
        success: 'bg-success',
        danger: 'bg-danger',
        warning: 'bg-warning',
        info: 'bg-info'
    };
    
    const icons = {
        success: 'fa-check-circle',
        danger: 'fa-exclamation-circle',
        warning: 'fa-exclamation-triangle',
        info: 'fa-info-circle'
    };
    
    notification.className = `alert ${bgColors[type]} text-white alert-dismissible fade show shadow`;
    notification.innerHTML = `
        <i class="fas ${icons[type]} me-2"></i>
        ${message}
        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="alert"></button>
    `;
    
    container.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.remove();
    }, 5000);
}

// Scroll Animations
function handleScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe cards
    document.querySelectorAll('.card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(card);
    });
}

// Auto-refresh Emergency Requests
function startEmergencyRequestsAutoRefresh() {
    // Simulate real-time updates every 30 seconds
    setInterval(() => {
        // Update timestamps
        const timeElements = document.querySelectorAll('.emergency-card .fa-clock');
        timeElements.forEach(el => {
            const parent = el.parentElement;
            if (parent.textContent.includes('Just now')) {
                parent.innerHTML = '<i class="fas fa-clock text-danger"></i> <small>Posted: 1 min ago</small>';
            }
        });
    }, 30000);
}

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Blood Type Compatibility Checker
function checkBloodCompatibility(donorType, recipientType) {
    const compatibility = {
        'O-': ['O-', 'O+', 'A-', 'A+', 'B-', 'B+', 'AB-', 'AB+'],
        'O+': ['O+', 'A+', 'B+', 'AB+'],
        'A-': ['A-', 'A+', 'AB-', 'AB+'],
        'A+': ['A+', 'AB+'],
        'B-': ['B-', 'B+', 'AB-', 'AB+'],
        'B+': ['B+', 'AB+'],
        'AB-': ['AB-', 'AB+'],
        'AB+': ['AB+']
    };
    
    return compatibility[donorType]?.includes(recipientType) || false;
}

// Add event listeners for blood bank directions
document.addEventListener('click', function(e) {
    if (e.target.closest('.btn-outline-danger') && e.target.textContent.includes('Get Directions')) {
        e.preventDefault();
        showNotification('Opening directions in your default maps application...', 'info');
        // In a real app, this would open Google Maps or similar
    }
});

// Handle camp registration buttons
document.querySelectorAll('.btn-outline-danger').forEach(btn => {
    if (btn.textContent.includes('Register for Camp')) {
        btn.addEventListener('click', function() {
            showNotification('Camp registration form will open shortly. Thank you for your interest!', 'success');
            // In a real app, this would open a registration form
        });
    }
});

// Emergency notification sound (optional)
function playEmergencyAlert() {
    // In a real app, you might play a sound for critical emergencies
    console.log('Emergency alert triggered');
}

// Show welcome notification on first visit
window.addEventListener('load', function() {
    setTimeout(() => {
        showNotification('Welcome to BloodConnect! Your donation can save lives. 🩸', 'info');
    }, 1000);
});

// Console message
console.log('%c🩸 BloodConnect - Saving Lives Together', 'color: #dc3545; font-size: 20px; font-weight: bold;');
console.log('%cEvery 2 seconds someone needs blood. Be a hero today!', 'color: #666; font-size: 12px;');
