// Job Details Page JavaScript

document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const jobId = params.get('id');
    
    if (!jobId) {
        document.getElementById('jobDetailsContainer').innerHTML = '<p>Job not found</p>';
        return;
    }
    
    loadJobDetails(jobId);
    updateNavBar();
});

async function loadJobDetails(jobId) {
    try {
        const response = await fetch(`/api/jobs/${jobId}`);
        if (!response.ok) throw new Error('Job not found');
        
        const job = await response.json();
        displayJobDetails(job);
    } catch (error) {
        document.getElementById('jobDetailsContainer').innerHTML = '<p>Error loading job details</p>';
    }
}

function displayJobDetails(job) {
    const container = document.getElementById('jobDetailsContainer');
    const token = localStorage.getItem('token');
    const user = token ? JSON.parse(localStorage.getItem('user')) : null;
    
    let applyButton = '';
    if (token && user.userType === 'jobSeeker') {
        applyButton = `<button class="btn-apply-job" onclick="applyForJob('${job._id}')">Apply Now</button>`;
    } else if (!token) {
        applyButton = `<button class="btn-apply-job" onclick="window.location.href='login.html'">Login to Apply</button>`;
    }
    
    container.innerHTML = `
        <h1>${job.title}</h1>
        
        <div class="company-info">
            <h3>📍 ${job.companyName}</h3>
        </div>
        
        <div class="job-meta">
            <div class="meta-item">
                <div class="label">Location</div>
                <div class="value">${job.location}</div>
            </div>
            <div class="meta-item">
                <div class="label">Job Type</div>
                <div class="value">${job.jobType}</div>
            </div>
            <div class="meta-item">
                <div class="label">Experience</div>
                <div class="value">${job.experience}</div>
            </div>
            ${job.salaryMin > 0 ? `
            <div class="meta-item">
                <div class="label">Salary Range</div>
                <div class="value">$${job.salaryMin.toLocaleString()} - $${job.salaryMax.toLocaleString()}</div>
            </div>
            ` : ''}
        </div>
        
        <div class="section">
            <h2>Job Description</h2>
            <p>${job.description.replace(/\n/g, '<br>')}</p>
        </div>
        
        ${job.responsibilities ? `
        <div class="section">
            <h2>Responsibilities</h2>
            <p>${job.responsibilities.replace(/\n/g, '<br>')}</p>
        </div>
        ` : ''}
        
        ${job.qualifications ? `
        <div class="section">
            <h2>Required Qualifications</h2>
            <p>${job.qualifications.replace(/\n/g, '<br>')}</p>
        </div>
        ` : ''}
        
        <div class="apply-section">
            ${applyButton}
            <button class="btn-apply-job" onclick="window.history.back()" style="background-color: #6b7280;">Back</button>
        </div>
    `;
}

function updateNavBar() {
    const token = localStorage.getItem('token');
    const navAuth = document.getElementById('navAuth');
    const navLoggedIn = document.getElementById('navLoggedIn');
    
    if (token) {
        if (navAuth) navAuth.style.display = 'none';
        if (navLoggedIn) navLoggedIn.style.display = 'flex';
    } else {
        if (navAuth) navAuth.style.display = 'block';
        if (navLoggedIn) navLoggedIn.style.display = 'none';
    }
}

async function applyForJob(jobId) {
    const coverLetter = prompt('Enter your cover letter:');
    if (!coverLetter) return;
    
    try {
        const token = localStorage.getItem('token');
        const response = await fetch('/api/applications', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ jobId, coverLetter })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            alert('Application submitted successfully!');
            window.location.href = 'dashboard.html';
        } else {
            alert(data.message || 'Failed to submit application');
        }
    } catch (error) {
        alert('Error submitting application: ' + error.message);
    }
}

function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = 'index.html';
}
