from django.urls import path
from .views import (
    GitHubStatsView,
    SpotifyStatsView,
    WeatherStatsView,
    TwitterStatsView,
    ProductivityStatsView,
    RecentActivityView,
    SpotifyPlaybackView,
    SpotifyLoginView,
    SpotifyCallbackView
)

urlpatterns = [
    path('github/', GitHubStatsView.as_view(), name='github_stats'),
    path('spotify/', SpotifyStatsView.as_view(), name='spotify_stats'),
    path('spotify/control/', SpotifyPlaybackView.as_view(), name='spotify_control'),
    path('spotify/login/', SpotifyLoginView.as_view(), name='spotify_login'),
    path('spotify/callback', SpotifyCallbackView.as_view(), name='spotify_callback'),
    path('weather/', WeatherStatsView.as_view(), name='weather_stats'),
    path('twitter/', TwitterStatsView.as_view(), name='twitter_stats'),
    path('productivity/', ProductivityStatsView.as_view(), name='productivity_stats'),
    path('activity/', RecentActivityView.as_view(), name='recent_activity'),
]
