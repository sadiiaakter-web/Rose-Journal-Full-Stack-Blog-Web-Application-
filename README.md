# Django Basic App - Step-by-Step Creation Guide

This guide documents the complete process of creating this Django application from scratch. Follow these steps to build a basic blog application with Django, including models, views, templates, and deployment configuration.

## 1. Project Initialization

### 1.1. Create Project Directory and Virtual Environment

First, create a new directory for your project and set up a Python virtual environment to manage dependencies.

```bash
# Create project directory
mkdir django-basic
cd django-basic

# Create virtual environment
python3 -m venv venv

# Activate virtual environment
# Linux/macOS:
source venv/bin/activate
# Windows:
# venv\Scripts\activate
```

### 1.2. Install Dependencies

Install Django and other necessary packages. We use `gunicorn` for the production server and `whitenoise` for serving static files.

```bash
pip install django gunicorn whitenoise
```

Generate a `requirements.txt` file to track these dependencies:

```bash
pip freeze > requirements.txt
```

### 1.3. Start Django Project

Initialize the Django project. note the `.` at the end to create it in the current directory.

```bash
django-admin startproject config .
```

### 1.4. Create Django App

Create a new app named `core` where our blog logic will reside.

```bash
python manage.py startapp core
```

## 2. Configuration

### 2.1. Update `settings.py`

Open `config/settings.py` and make the following changes:

1.  **Register the App**: Add `'core'` to `INSTALLED_APPS`.
2.  **Middleware Service**: Add `'whitenoise.middleware.WhiteNoiseMiddleware'` to `MIDDLEWARE` (place it after `SecurityMiddleware`).
3.  **Static Files**: Configure `STATIC_ROOT`.
4.  **Hosts**: Update `ALLOWED_HOSTS`.

```python
# config/settings.py

ALLOWED_HOSTS = ['*']  # For development/demo purposes

INSTALLED_APPS = [
    # ... existing apps ...
    'core', # Add this
]

MIDDLEWARE = [
    'django.middleware.security.SecurityMiddleware',
    'whitenoise.middleware.WhiteNoiseMiddleware', # Add this
    # ... other middleware ...
]

# ...

STATIC_URL = 'static/'
STATIC_ROOT = BASE_DIR / 'staticfiles' # Add this
```

### 2.2. Configure URLs

Include the `core` app's URLs in the main project configuration.

```python
# config/urls.py

from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),
    path('', include('core.urls')), # Add this
]
```

## 3. Core Logic Implementation

### 3.1. Define the Model

Create the database model for blog posts in `core/models.py`.

```python
# core/models.py
from django.db import models

class Post(models.Model):
    title = models.CharField(max_length=200)
    content = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.title
```

### 3.2. Create the Form

Create `core/forms.py` to handle post creation.

```python
# core/forms.py
from django import forms
from .models import Post

class PostForm(forms.ModelForm):
    class Meta:
        model = Post
        fields = ['title', 'content']
        widgets = {
            'title': forms.TextInput(attrs={'class': 'form-control'}),
            'content': forms.Textarea(attrs={'class': 'form-control', 'rows': 5}),
        }
```

### 3.3. Create Views

Define views to list, view, and create posts in `core/views.py`.

```python
# core/views.py
from django.views.generic import ListView, DetailView, CreateView
from django.urls import reverse_lazy
from .models import Post
from .forms import PostForm

class PostListView(ListView):
    model = Post
    template_name = 'core/post_list.html'
    context_object_name = 'posts'
    ordering = ['-created_at']

class PostDetailView(DetailView):
    model = Post
    template_name = 'core/post_detail.html'

class PostCreateView(CreateView):
    model = Post
    form_class = PostForm
    template_name = 'core/post_form.html'
    success_url = reverse_lazy('post-list')
```

### 3.4. Define App URLs

Create `core/urls.py` and map the views.

```python
# core/urls.py
from django.urls import path
from .views import PostListView, PostDetailView, PostCreateView

urlpatterns = [
    path('', PostListView.as_view(), name='post-list'),
    path('post/<int:pk>/', PostDetailView.as_view(), name='post-detail'),
    path('post/new/', PostCreateView.as_view(), name='post-create'),
]
```

### 3.5. Register in Admin

Register the model in `core/admin.py` so it appears in the admin panel.

```python
# core/admin.py
from django.contrib import admin
from .models import Post

@admin.register(Post)
class PostAdmin(admin.ModelAdmin):
    list_display = ('title', 'created_at')
```

## 4. Templates

Create the `core/templates/core/` directory and add the following HTML files.

**`base.html`** (Main layout with Bootstrap):
```html
<!DOCTYPE html>
<html>
<head>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
    <title>Django Basic</title>
</head>
<body>
    <!-- Navbar and Content Block -->
    <div class="container mt-4">
        {% block content %}{% endblock %}
    </div>
</body>
</html>
```

**`post_list.html`**:
```html
{% extends 'core/base.html' %}
{% block content %}
    <h1>Blog Posts</h1>
    {% for post in posts %}
        <div class="card mb-3">
            <div class="card-body">
                <h2><a href="{% url 'post-detail' post.pk %}">{{ post.title }}</a></h2>
                <p>{{ post.content|truncatewords:30 }}</p>
            </div>
        </div>
    {% endfor %}
{% endblock %}
```

*(Create `post_detail.html` and `post_form.html` similarly)*

## 5. Final Setup

### 5.1. Database Migration

Create the database tables based on your models.

```bash
python manage.py makemigrations
python manage.py migrate
```

### 5.2. Create Admin User

Create a superuser to access the admin site.

```bash
python manage.py createsuperuser
```

### 5.3. Run Server

**Development Server:**
Start the Django development server for local testing.

```bash
python manage.py runserver
```

**Production Server (Gunicorn):**
To run the application using Gunicorn (as you would in production):

```bash
gunicorn config.wsgi:application --bind 0.0.0.0:8000
```

Visit `http://127.0.0.1:8000/` to see your app!



# Django Basic Blog Application
### Step-by-Step Project Creation Guide

A beginner-friendly guide to building a basic Blog Application using Django. This documentation covers project initialization, configuration, models, forms, views, templates, database setup, and deployment preparation.

---

## Table of Contents

1. [Project Initialization](#1-project-initialization)
2. [Project Configuration](#2-project-configuration)
3. [Core Application Logic](#3-core-application-logic)
4. [HTML Templates](#4-html-templates)
5. [Database Setup](#5-database-setup)
6. [Running the Application](#6-running-the-application)

---

# 1. Project Initialization

### 1.1 Create Project Directory

First, create a project directory and navigate into it.

```bash
mkdir django-basic
cd django-basic
```

### 1.2 Create a Virtual Environment

A virtual environment helps manage project dependencies separately.

```bash
python -m venv venv
```

Activate the environment:

**Windows:**
```powershell
venv\Scripts\activate
```

**Linux / macOS:**
```bash
source venv/bin/activate
```

### 1.3 Install Dependencies

Install Django and the required packages.

```bash
pip install django gunicorn whitenoise
```

Save the installed packages:

```bash
pip freeze > requirements.txt
```

### 1.4 Create Django Project

Initialize the Django project using the following command:

```bash
django-admin startproject config .
```

The dot (`.`) creates the project in the current directory.

### 1.5 Create Core Application

Create an application named `core`.

```bash
python manage.py startapp core
```

---

# 2. Project Configuration

### 2.1 Configure settings.py

Open `config/settings.py` and make the following changes.

**Register the Core App**

Add `core` to `INSTALLED_APPS`.

```python
INSTALLED_APPS = [
    # Existing Django applications
    'core',
]
```

**Configure Middleware**

Add WhiteNoise middleware immediately after Django's SecurityMiddleware.

```python
MIDDLEWARE = [
    'django.middleware.security.SecurityMiddleware',
    'whitenoise.middleware.WhiteNoiseMiddleware',
    # Other middleware
]
```

**Configure Hosts and Static Files**

```python
ALLOWED_HOSTS = ['*']

STATIC_URL = 'static/'
STATIC_ROOT = BASE_DIR / 'staticfiles'
```

### 2.2 Configure Project URLs

Open `config/urls.py` and include the core application's URLs.

```python
from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),
    path('', include('core.urls')),
]
```

---

# 3. Core Application Logic

### 3.1 Create the Post Model

Open `core/models.py`.

The Post model defines the structure of blog posts in the database.

```python
from django.db import models

class Post(models.Model):
    title = models.CharField(max_length=200)
    content = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.title
```

**Model Fields:**

| Field | Description |
|---|---|
| title | Blog post title |
| content | Main blog content |
| created_at | Post creation date |
| updated_at | Last update date |

### 3.2 Create the Post Form

Create or open `core/forms.py`.

Use Django ModelForm to handle post creation.

```python
from django import forms
from .models import Post

class PostForm(forms.ModelForm):
    class Meta:
        model = Post
        fields = ['title', 'content']
        widgets = {
            'title': forms.TextInput(
                attrs={'class': 'form-control'}
            ),
            'content': forms.Textarea(
                attrs={
                    'class': 'form-control',
                    'rows': 5
                }
            ),
        }
```

### 3.3 Create Application Views

Open `core/views.py`.

The following class-based views handle listing, viewing, and creating blog posts.

```python
from django.views.generic import ListView, DetailView, CreateView
from django.urls import reverse_lazy
from .models import Post
from .forms import PostForm

class PostListView(ListView):
    model = Post
    template_name = 'core/post_list.html'
    context_object_name = 'posts'
    ordering = ['-created_at']


class PostDetailView(DetailView):
    model = Post
    template_name = 'core/post_detail.html'


class PostCreateView(CreateView):
    model = Post
    form_class = PostForm
    template_name = 'core/post_form.html'
    success_url = reverse_lazy('post-list')
```

### 3.4 Configure Core URLs

Create or open `core/urls.py`.

```python
from django.urls import path
from .views import PostListView, PostDetailView, PostCreateView

urlpatterns = [
    path('', PostListView.as_view(), name='post-list'),
    path('post/<int:pk>/', PostDetailView.as_view(), name='post-detail'),
    path('post/new/', PostCreateView.as_view(), name='post-create'),
]
```

### 3.5 Register the Model in Django Admin

Open `core/admin.py`.

```python
from django.contrib import admin
from .models import Post

@admin.register(Post)
class PostAdmin(admin.ModelAdmin):
    list_display = ('title', 'created_at')
```

This allows administrators to manage blog posts through the Django Admin Panel.

---

# 4. HTML Templates

Create the following directory structure:

```text
core/
└── templates/
    └── core/
        ├── base.html
        ├── post_list.html
        ├── post_detail.html
        └── post_form.html
```

### 4.1 Base Template

Create `base.html`.

This template provides the main layout and Bootstrap styling.

```html
<!DOCTYPE html>
<html>
<head>
    <title>Django Basic Blog</title>

    <link
        href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css"
        rel="stylesheet"
    >
</head>

<body>
    <div class="container mt-4">
        {% block content %}
        {% endblock %}
    </div>
</body>
</html>
```

### 4.2 Blog Post List

Create `post_list.html`.

```html
{% extends 'core/base.html' %}

{% block content %}

<h1 class="mb-4">Blog Posts</h1>

{% for post in posts %}

<div class="card mb-3">
    <div class="card-body">

        <h2>
            <a href="{% url 'post-detail' post.pk %}">
                {{ post.title }}
            </a>
        </h2>

        <p>{{ post.content|truncatewords:30 }}</p>

    </div>
</div>

{% empty %}

<p>No posts found.</p>

{% endfor %}

{% endblock %}
```

### 4.3 Additional Templates

Create `post_detail.html` to display an individual blog post and `post_form.html` to display the post creation form.

---

# 5. Database Setup

### 5.1 Create Database Migrations

Run the following commands:

```bash
python manage.py makemigrations
python manage.py migrate
```

These commands create and apply database migrations.

### 5.2 Create an Admin User

Create a superuser to access the Django Admin Panel.

```bash
python manage.py createsuperuser
```

Follow the terminal instructions to set your username, email, and password.

---

# 6. Running the Application

### 6.1 Start the Development Server

Run the Django development server:

```bash
python manage.py runserver
```

Open your browser and visit:

**http://127.0.0.1:8000/**

### 6.2 Access Django Admin

Visit:

**http://127.0.0.1:8000/admin/**

Log in using your superuser credentials.

### 6.3 Production Server with Gunicorn

For production deployment, Gunicorn can be used as the application server.

```bash
gunicorn config.wsgi:application --bind 0.0.0.0:8000
```

---

# Project Summary

The Django Basic Blog Application demonstrates the fundamental concepts of Django web development.

**Key Concepts Covered:**

- Django project and app creation
- Virtual environment and dependency management
- Models and database relationships
- Django ModelForms
- Class-based views
- URL routing
- HTML templates
- Django Admin Panel
- Database migrations
- Development and production server setup

---

**Project:** Django Basic Blog Application  
**Framework:** Django  
**Database:** SQLite  
**Purpose:** Educational Project / Web Development Practice

*End of Documentation*