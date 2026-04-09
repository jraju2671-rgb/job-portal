import React, { useState, useEffect } from 'react';
import { jobsAPI } from '../services/api';

const SavedJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [searchParams, setSearchParams] = useState({
    q: '',
    location: '',
    job_type: ''
  });

  useEffect(() => {
    loadJobs();
  }, []);

  const loadJobs = async () => {
    try {
      const response = await jobsAPI.searchJobs(searchParams);
      setJobs(response.data);
    } catch (error) {
      console.error('Error loading jobs:', error);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    loadJobs();
  };

  const handleApply = async (jobId) => {
    try {
      await jobsAPI.applyForJob(jobId);
      alert('Application submitted successfully!');
    } catch (error) {
      alert('Error applying for job');
    }
  };

  return (
    <div className='page_container'>
      <h2>Job Search</h2>
      <form className="search-form" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search jobs..."
          value={searchParams.q}
          onChange={(e) => setSearchParams({...searchParams, q: e.target.value})}
        />
        <input
          type="text"
          placeholder="Location"
          value={searchParams.location}
          onChange={(e) => setSearchParams({...searchParams, location: e.target.value})}
        />
        <select
          value={searchParams.job_type}
          onChange={(e) => setSearchParams({...searchParams, job_type: e.target.value})}
        >
          <option value="">All Types</option>
          <option value="FT">Full-time</option>
          <option value="PT">Part-time</option>
          <option value="RE">Remote</option>
          <option value="IN">Internship</option>
        </select>
        <button type="submit">Search</button>
      </form>

      <div className="jobs-list">
        {jobs.map(job => (
          <div key={job.id} className="job-card">
            <h3>{job.title}</h3>
            <p>{job.company} - {job.location}</p>
            <p>{job.description}</p>
            <p>Salary: {job.salary ? `$${job.salary}` : 'Not specified'}</p>
            <button 
              className="beacon-btn-secondary"
              onClick={() => handleApply(job.id)}
            >
              Apply Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SavedJobs;
