"""
URL configuration for careerconnect project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/6.1/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.urls import path
from django.views.generic import TemplateView
urlpatterns = [
    path('admin/', admin.site.urls),
    path(
        "company/dashboard/",
        TemplateView.as_view(
            template_name="internships/company/dashboard.html"
        ),
        name="company_dashboard",
    ),
    path(
        "company/internships/",
        TemplateView.as_view(
            template_name="internships/company/my_internships.html"
        ),
        name="my_internships",
    ),
    path(
        "company/internships/create/",
        TemplateView.as_view(
            template_name="internships/company/create_internship.html"
        ),
        name="create_internship",
    ),
    path(
        "company/internships/<int:pk>/edit/",
        TemplateView.as_view(
            template_name="internships/company/edit_internship.html"
        ),
        name="edit_internship",
    ),
    path(
        "company/internships/<int:pk>/delete/",
        TemplateView.as_view(
            template_name="internships/company/delete_internship.html"
        ),
        name="delete_internship",
    ),
]
