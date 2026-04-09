# Job Portal

A full-stack job portal application connecting job seekers with employers.

## Features

### User Authentication
- User registration and login
- JWT-based authentication
- Role-based access (Job Seeker / Employer)

### Job Management
- Employers can post job listings
- Job seekers can search and filter jobs
- Job applications with resume upload

### Dashboard
- Personalized dashboard for job seekers and employers
- Application tracking for job seekers
- Job management for employers

### User Profiles
- Editable user profiles
- Contact information and location

## Tech Stack

### Backend
- Django 5.2
- Django REST Framework
- JWT Authentication
- SQLite Database

### Frontend
- React 19
- TypeScript
- Vite
- Axios for API calls

## Setup Instructions

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Activate virtual environment:
   ```bash
   venv\Scripts\activate  # Windows
   ```

3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Run migrations:
   ```bash
   python manage.py makemigrations
   python manage.py migrate
   ```

5. Create superuser (optional):
   ```bash
   python manage.py createsuperuser
   ```

6. Run the server:
   ```bash
   python manage.py runserver
   ```

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

## API Endpoints

### Authentication
- `POST /api/users/register/` - Register new user
- `POST /api/users/login/` - Login user
- `GET /api/users/profile/` - Get user profile
- `PATCH /api/users/profile/` - Update user profile

### Jobs
- `GET /api/jobs/` - List all jobs
- `POST /api/jobs/` - Create new job (employers only)
- `GET /api/jobs/{id}/` - Get job details
- `PUT /api/jobs/{id}/` - Update job (owner only)
- `DELETE /api/jobs/{id}/` - Delete job (owner only)
- `GET /api/jobs/search/` - Search jobs with filters
- `POST /api/jobs/{id}/apply/` - Apply for job
- `GET /api/jobs/my-jobs/` - Get jobs posted by user
- `GET /api/jobs/applications/` - Get user's applications
- `GET /api/jobs/{id}/applications/` - Get applications for job (owner only)

## How to Access

### Frontend Application
- **URL**: http://localhost:5176 (or the port shown when running `npm run dev`)
- **Features**: User interface for job seekers and employers

### Backend API
- **Base URL**: http://localhost:8000
- **Admin Panel**: http://localhost:8000/admin (username: admin, password: admin123)
- **API Documentation**: Available at http://localhost:8000/api/ (DRF browsable API)

### Sample Users
- **Admin**: username: `admin`, password: `admin123`
- **Employer**: username: `employer1`, password: `password123`
- **Job Seeker**: Create a new account with role "jobseeker"

## Security Features

- JWT token authentication
- CORS enabled for frontend-backend communication
- User permission checks
- Secure password handling

## Future Enhancements

- Email notifications
- Advanced search filters
- Resume parsing
- Interview scheduling
- Company profiles
- Job recommendations

## Contributing

This is an open-source project. Feel free to contribute by:
- Reporting bugs
- Suggesting features
- Submitting pull requests

## License

MIT License