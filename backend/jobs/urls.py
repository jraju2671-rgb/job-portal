from django.urls import path
from .views import (
    JobListCreateView, JobDetailView, my_jobs, apply_for_job,
    my_applications, job_applications, search_jobs
)

urlpatterns = [
    path('', JobListCreateView.as_view(), name='job-list-create'),
    path('<int:pk>/', JobDetailView.as_view(), name='job-detail'),
    path('my-jobs/', my_jobs, name='my-jobs'),
    path('<int:job_id>/apply/', apply_for_job, name='apply-for-job'),
    path('applications/', my_applications, name='my-applications'),
    path('<int:job_id>/applications/', job_applications, name='job-applications'),
    path('search/', search_jobs, name='search-jobs'),
]