import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { jobsAPI } from '../services/api';
import './Dashboard.css';

const Dashboard = () => {
  const { user } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [myJobs, setMyJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [jobForm, setJobForm] = useState({
    title: '',
    company: '',
    location: '',
    description: '',
    salary: '',
    job_type: 'FT'
  });

  useEffect(() => {
    if (user?.role === 'employer') {
      loadMyJobs();
    } else {
      loadJobs();
      loadApplications();
    }
  }, [user]);

  const loadJobs = async () => {
    try {
      const response = await jobsAPI.getJobs();
      setJobs(response.data.slice(0, 5)); // Show latest 5
    } catch (error) {
      console.error('Error loading jobs:', error);
    }
  };

  const loadMyJobs = async () => {
    try {
      const response = await jobsAPI.getMyJobs();
      setMyJobs(response.data);
    } catch (error) {
      console.error('Error loading my jobs:', error);
    }
  };

  const loadApplications = async () => {
    try {
      const response = await jobsAPI.getMyApplications();
      setApplications(response.data);
    } catch (error) {
      console.error('Error loading applications:', error);
    }
  };

  const handleCreateJob = async (e) => {
    e.preventDefault();
    try {
      await jobsAPI.createJob(jobForm);
      setJobForm({
        title: '',
        company: '',
        location: '',
        description: '',
        salary: '',
        job_type: 'FT'
      });
      setShowCreateForm(false);
      loadMyJobs();
    } catch (error) {
      console.error('Error creating job:', error);
    }
  };

  const handleApply = async (jobId) => {
    try {
      await jobsAPI.applyForJob(jobId);
      loadApplications();
      alert('Application submitted successfully!');
    } catch (error) {
      alert('Error applying for job');
    }
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Dashboard</h1>
        <p>Welcome back, {user?.first_name || user?.username}!</p>
      </header>

      {user?.role === 'employer' ? (
        <div>
          <div className="employer-actions">
            <button 
              className="beacon-btn-primary" 
              onClick={() => setShowCreateForm(!showCreateForm)}
            >
              {showCreateForm ? 'Cancel' : 'Post New Job'}
            </button>
          </div>

          {showCreateForm && (
            <form className="job-form" onSubmit={handleCreateJob}>
              <input
                type="text"
                placeholder="Job Title"
                value={jobForm.title}
                onChange={(e) => setJobForm({...jobForm, title: e.target.value})}
                required
              />
              <input
                type="text"
                placeholder="Company"
                value={jobForm.company}
                onChange={(e) => setJobForm({...jobForm, company: e.target.value})}
                required
              />
              <input
                type="text"
                placeholder="Location"
                value={jobForm.location}
                onChange={(e) => setJobForm({...jobForm, location: e.target.value})}
                required
              />
              <textarea
                placeholder="Description"
                value={jobForm.description}
                onChange={(e) => setJobForm({...jobForm, description: e.target.value})}
                required
              />
              <input
                type="number"
                placeholder="Salary"
                value={jobForm.salary}
                onChange={(e) => setJobForm({...jobForm, salary: e.target.value})}
              />
              <select
                value={jobForm.job_type}
                onChange={(e) => setJobForm({...jobForm, job_type: e.target.value})}
              >
                <option value="FT">Full-time</option>
                <option value="PT">Part-time</option>
                <option value="RE">Remote</option>
                <option value="IN">Internship</option>
              </select>
              <button type="submit">Create Job</button>
            </form>
          )}

          <section className="jobs-section">
            <h2>My Posted Jobs</h2>
            {myJobs.length === 0 ? (
              <p>No jobs posted yet.</p>
            ) : (
              <div className="jobs-list">
                {myJobs.map(job => (
                  <div key={job.id} className="job-card">
                    <h3>{job.title}</h3>
                    <p>{job.company} - {job.location}</p>
                    <p>{job.description}</p>
                    <small>Posted on {new Date(job.created_at).toLocaleDateString()}</small>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      ) : (
        <div>
          <div className="stats-grid">
            <div className="stat-card">
              <span className="stat-label">Applications</span>
              <div className="stat-value">{applications.length}</div>
            </div>
            <div className="stat-card">
              <span className="stat-label">Interviews</span>
              <div className="stat-value">{applications.filter(app => app.status === 'Interview').length}</div>
            </div>
            <div className="stat-card">
              <span className="stat-label">Pending</span>
              <div className="stat-value">{applications.filter(app => app.status === 'Pending').length}</div>
            </div>
          </div>

          <section className="jobs-section">
            <h2>Latest Jobs</h2>
            {jobs.length === 0 ? (
              <p>No jobs available.</p>
            ) : (
              <div className="jobs-list">
                {jobs.map(job => (
                  <div key={job.id} className="job-card">
                    <h3>{job.title}</h3>
                    <p>{job.company} - {job.location}</p>
                    <p>{job.description.substring(0, 100)}...</p>
                    <button 
                      className="beacon-btn-secondary"
                      onClick={() => handleApply(job.id)}
                    >
                      Apply Now
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
};

export default Dashboard;