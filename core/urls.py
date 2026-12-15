from django.urls import path
from .views import (
    PostListView,
    PostDetailView,
    PostCreateView,
    PostListCreateAPI,
    PostDetailAPI,
)
urlpatterns = [
    path('', PostListView.as_view(), name='post-list'),
    path('post/<int:pk>/', PostDetailView.as_view(), name='post-detail'),
    path('post/new/', PostCreateView.as_view(), name='post-create'),
    path('api/posts/', PostListCreateAPI.as_view(), name='post-list-create'),
    path('api/posts/<int:pk>/', PostDetailAPI.as_view(), name='post-detail-api'),
]

