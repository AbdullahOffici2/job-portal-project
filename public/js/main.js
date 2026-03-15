// Main JavaScript for Homepage

document.addEventListener('DOMContentLoaded', () => {
    loadJobs();
    setupHamburgerMenu();
});

// Hamburger Menu
function setupHamburgerMenu() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }
}

// Load and display jobs
async function loadJobs() {
    try {
        const response = await fetch('/api/jobs');
        const jobs = await response.json();
        displayJobs(jobs);
    } catch (error) {
        console.error('Error loading jobs:', error);
    }
}

// Display jobs in the list
function displayJobs(jobs) {
    const jobsList = document.getElementById('jobsList');
    
    if (jobs.length === 0) {
        jobsList.innerHTML = '<p style="grid-column: 1/-1; text-align: center;">No jobs found</p>';
        return;
    }

    jobsList.innerHTML = jobs.map(job => `
        <div class="job-card" onclick="viewJobDetails('${job._id}')">
            <h3>${job.title}</h3>
            <div class="company">${job.companyName}</div>
            <div class="location">📍 ${job.location}</div>
            <div class="description">${job.description.substring(0, 100)}...</div>
            <div class="meta">
                <span class="badge">${job.jobType}</span>
                <span class="badge">${job.experience}</span>
            </div>
            ${job.salaryMin > 0 ? `<div class="salary">$${job.salaryMin.toLocaleString()} - $${job.salaryMax.toLocaleString()}</div>` : ''}
            <button class="btn-apply">View Details</button>
        </div>
    `).join('');
}

// Search jobs
function searchJobs() {
    const keyword = document.getElementById('searchKeyword').value;
    const location = document.getElementById('searchLocation').value;
    
    fetchJobsWithFilters({ keyword, location });
}

// Apply filters
function applyFilters() {
    const jobType = document.getElementById('filterJobType').value;
    const experience = document.getElementById('filterExperience').value;
    const salaryMin = document.getElementById('filterSalaryMin').value;
    const salaryMax = document.getElementById('filterSalaryMax').value;
    
    fetchJobsWithFilters({ jobType, experience, salaryMin, salaryMax });
}

// Fetch jobs with filters
async function fetchJobsWithFilters(filters) {
    try {
        const params = new URLSearchParams();
        if (filters.keyword) params.append('keyword', filters.keyword);
        if (filters.location) params.append('location', filters.location);
        if (filters.jobType) params.append('jobType', filters.jobType);
        if (filters.experience) params.append('experience', filters.experience);
        if (filters.salaryMin) params.append('salaryMin', filters.salaryMin);
        if (filters.salaryMax) params.append('salaryMax', filters.salaryMax);
        
        const response = await fetch(`/api/jobs?${params}`);
        const jobs = await response.json();
        displayJobs(jobs);
    } catch (error) {
        console.error('Error fetching jobs:', error);
    }
}

// View job details
function viewJobDetails(jobId) {
    window.location.href = `/job-details.html?id=${jobId}`;
}
