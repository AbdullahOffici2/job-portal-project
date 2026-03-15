// Dashboard JavaScript

document.addEventListener('DOMContentLoaded', () => {
    checkAuthentication();
    loadUserProfile();
    setupEventListeners();
});

function checkAuthentication() {
    const token = localStorage.getItem('token');
    if (!token) {
        window.location.href = 'login.html';
        return;
    }
    
    const user = JSON.parse(localStorage.getItem('user'));
    document.getElementById('userName').textContent = user.name;
    
    // Show/hide tabs based on user type
    if (user.userType === 'employer') {
        document.getElementById('menuJobs').style.display = 'none';
        document.getElementById('menuApplications').style.display = 'none';
        document.getElementById('menuPostJob').style.display = 'block';
        document.getElementById('menuCandidates').style.display = 'block';
    } else {
        document.getElementById('menuJobs').style.display = 'block';
        document.getElementById('menuApplications').style.display = 'block';
        document.getElementById('menuPostJob').style.display = 'none';
        document.getElementById('menuCandidates').style.display = 'none';
    }
}

function setupEventListeners() {
    document.getElementById('profileForm').addEventListener('submit', updateProfile);
    document.getElementById('postJobForm').addEventListener('submit', postJob);
}

async function loadUserProfile() {
    try {
        const response = await fetch('/api/users/profile', {
            headers: getAuthHeader()
        });
        
        if (!response.ok) throw new Error('Failed to load profile');
        
        const user = await response.json();
        
        document.getElementById('profileName').value = user.name;
        document.getElementById('profileEmail').value = user.email;
        document.getElementById('profilePhone').value = user.phone || '';
        document.getElementById('profileLocation').value = user.location || '';
        document.getElementById('profileBio').value = user.bio || '';
        
        if (user.userType === 'jobSeeker') {
            document.getElementById('jobSeekerFields').style.display = 'block';
            document.getElementById('employerFields').style.display = 'none';
            document.getElementById('profileResume').value = user.resume || '';
        } else {
            document.getElementById('jobSeekerFields').style.display = 'none';
            document.getElementById('employerFields').style.display = 'block';
            document.getElementById('companyName').value = user.companyName || '';
            document.getElementById('companyWebsite').value = user.companyWebsite || '';
            document.getElementById('companyDescription').value = user.companyDescription || '';
            
            loadEmployerJobs();
            loadCandidates();
        }
        
        loadApplications();
    } catch (error) {
        console.error('Error loading profile:', error);
    }
}

function showTab(tabName) {
    // Hide all tabs
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Remove active class from all menu items
    document.querySelectorAll('.menu-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Show selected tab
    const tabId = tabName + 'Tab';
    const tabElement = document.getElementById(tabId);
    if (tabElement) {
        tabElement.classList.add('active');
    }
    
    // Add active class to clicked menu item
    event.target.classList.add('active');
}

async function updateProfile(e) {
    e.preventDefault();
    
    const user = JSON.parse(localStorage.getItem('user'));
    const updateData = {
        name: document.getElementById('profileName').value,
        phone: document.getElementById('profilePhone').value,
        location: document.getElementById('profileLocation').value,
        bio: document.getElementById('profileBio').value
    };
    
    if (user.userType === 'jobSeeker') {
        updateData.resume = document.getElementById('profileResume').value;
    } else {
        updateData.companyName = document.getElementById('companyName').value;
        updateData.companyWebsite = document.getElementById('companyWebsite').value;
        updateData.companyDescription = document.getElementById('companyDescription').value;
    }
    
    try {
        const response = await fetch('/api/users/profile', {
            method: 'PUT',
            headers: getAuthHeader(),
            body: JSON.stringify(updateData)
        });
        
        if (!response.ok) throw new Error('Failed to update profile');
        
        alert('Profile updated successfully!');
    } catch (error) {
        alert('Error updating profile: ' + error.message);
    }
}

async function postJob(e) {
    e.preventDefault();
    
    const jobData = {
        title: document.getElementById('jobTitle').value,
        description: document.getElementById('jobDescription').value,
        responsibilities: document.getElementById('jobResponsibilities').value,
        qualifications: document.getElementById('jobQualifications').value,
        jobType: document.getElementById('jobType').value,
        location: document.getElementById('jobLocation').value,
        salaryMin: parseInt(document.getElementById('jobSalaryMin').value) || 0,
        salaryMax: parseInt(document.getElementById('jobSalaryMax').value) || 0,
        experience: document.getElementById('jobExperience').value
    };
    
    try {
        const response = await fetch('/api/jobs', {
            method: 'POST',
            headers: getAuthHeader(),
            body: JSON.stringify(jobData)
        });
        
        if (!response.ok) throw new Error('Failed to post job');
        
        alert('Job posted successfully!');
        document.getElementById('postJobForm').reset();
        loadEmployerJobs();
    } catch (error) {
        alert('Error posting job: ' + error.message);
    }
}

async function loadApplications() {
    try {
        const user = JSON.parse(localStorage.getItem('user'));
        const endpoint = user.userType === 'jobSeeker' 
            ? '/api/applications/seeker/applications'
            : '/api/applications/employer/applications';
        
        const response = await fetch(endpoint, {
            headers: getAuthHeader()
        });
        
        const applications = await response.json();
        const container = document.getElementById('applicationsContainer');
        
        if (applications.length === 0) {
            container.innerHTML = '<p>No applications yet</p>';
            return;
        }
        
        container.innerHTML = applications.map(app => `
            <div class="application-item">
                <h3>${app.jobTitle}</h3>
                <p><strong>Company:</strong> ${app.companyName}</p>
                ${user.userType === 'employer' ? `<p><strong>Applicant:</strong> ${app.applicantName}</p>` : ''}
                <p><strong>Applied:</strong> ${new Date(app.applicationDate).toLocaleDateString()}</p>
                <span class="application-status status-${app.status}">${app.status.toUpperCase()}</span>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error loading applications:', error);
    }
}

async function loadEmployerJobs() {
    try {
        const response = await fetch('/api/jobs/employer/jobs', {
            headers: getAuthHeader()
        });
        
        const jobs = await response.json();
        const container = document.getElementById('jobsContainer');
        
        if (jobs.length === 0) {
            container.innerHTML = '<p>No job listings yet</p>';
            return;
        }
        
        container.innerHTML = jobs.map(job => `
            <div class="job-item">
                <h3>${job.title}</h3>
                <p><strong>Location:</strong> ${job.location}</p>
                <p><strong>Type:</strong> ${job.jobType}</p>
                <p><strong>Applications:</strong> ${job.applicationsCount}</p>
                <p><strong>Posted:</strong> ${new Date(job.createdAt).toLocaleDateString()}</p>
                <button onclick="editJob('${job._id}')">Edit</button>
                <button onclick="deleteJob('${job._id}')" style="background-color: #ef4444;">Delete</button>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error loading jobs:', error);
    }
}

async function loadCandidates() {
    try {
        const response = await fetch('/api/applications/employer/applications', {
            headers: getAuthHeader()
        });
        
        const applications = await response.json();
        const container = document.getElementById('candidatesContainer');
        
        if (applications.length === 0) {
            container.innerHTML = '<p>No applications received yet</p>';
            return;
        }
        
        container.innerHTML = applications.map(app => `
            <div class="application-item">
                <h3>${app.jobTitle}</h3>
                <p><strong>Applicant:</strong> ${app.applicantName}</p>
                <p><strong>Email:</strong> ${app.applicantEmail}</p>
                <p><strong>Applied:</strong> ${new Date(app.applicationDate).toLocaleDateString()}</p>
                <select onchange="updateApplicationStatus('${app._id}', this.value)">
                    <option value="${app.status}">${app.status}</option>
                    <option value="pending">Pending</option>
                    <option value="reviewed">Reviewed</option>
                    <option value="shortlisted">Shortlisted</option>
                    <option value="rejected">Rejected</option>
                    <option value="accepted">Accepted</option>
                </select>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error loading candidates:', error);
    }
}

async function updateApplicationStatus(appId, status) {
    try {
        const response = await fetch(`/api/applications/${appId}/status`, {
            method: 'PUT',
            headers: getAuthHeader(),
            body: JSON.stringify({ status })
        });
        
        if (response.ok) {
            alert('Status updated successfully!');
            loadCandidates();
        }
    } catch (error) {
        alert('Error updating status: ' + error.message);
    }
}

async function deleteJob(jobId) {
    if (!confirm('Are you sure you want to delete this job?')) return;
    
    try {
        const response = await fetch(`/api/jobs/${jobId}`, {
            method: 'DELETE',
            headers: getAuthHeader()
        });
        
        if (response.ok) {
            alert('Job deleted successfully!');
            loadEmployerJobs();
        }
    } catch (error) {
        alert('Error deleting job: ' + error.message);
    }
}

function editJob(jobId) {
    alert('Edit functionality coming soon!');
}

function getAuthHeader() {
    const token = localStorage.getItem('token');
    return {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
    };
}

function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = 'index.html';
}
