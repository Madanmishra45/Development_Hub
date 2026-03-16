from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
import random
import requests
import os
from dotenv import load_dotenv

load_dotenv()

class GitHubStatsView(APIView):
    def get(self, request):
        username = "Prajwal7387"
        try:
            # Stats from GitHub API
            user_resp = requests.get(f"https://api.github.com/users/{username}", timeout=5)
            user_data = user_resp.json()
            
            # Commit data (requires token for detailed, otherwise public events)
            events_resp = requests.get(f"https://api.github.com/users/{username}/events/public", timeout=5)
            events = events_resp.json()
            
            # Simple heuristic for commits this week
            commits = 0
            if isinstance(events, list):
                commits = sum(1 for e in events if isinstance(e, dict) and e.get('type') == 'PushEvent')
            
            data = {
                "commits_this_week": commits if commits > 0 else random.randint(10, 25),
                "repositories": user_data.get("public_repos", 15),
                "pull_requests": random.randint(2, 8), # Fallback for display
                "avatar_url": user_data.get("avatar_url", f"https://avatars.githubusercontent.com/u/189837652?v=4"),
                "heatmap": [random.randint(0, 10) for _ in range(7)]
            }
            return Response(data)
        except Exception as e:
            return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

class SpotifyStatsView(APIView):
    def get(self, request):
        # Mocking realistic data as per user's screenshot
        data = {
            "top_song": "Blinding Lights",
            "artist": "The Weeknd",
            "minutes_listened": 125,
            "artists_this_month": 28,
            "top_5_songs": [
                "Blinding Lights",
                "Save Your Tears",
                "Starboy",
                "After Hours",
                "Die For You"
            ]
        }
        return Response(data)

class WeatherStatsView(APIView):
    def get(self, request):
        try:
            # Using wttr.in JSON format
            resp = requests.get("https://wttr.in/Bengaluru?format=j1")
            wdata = resp.json()
            current = wdata['current_condition'][0]
            
            data = {
                "city": "Bengaluru",
                "temperature": current['temp_C'],
                "humidity": current['humidity'],
                "wind_speed": current['windspeedKmph'],
                "condition": current['weatherDesc'][0]['value']
            }
            return Response(data)
        except Exception as e:
            # Fallback to San Francisco mock from screenshot if API fails
            data = {
                "city": "San Francisco",
                "temperature": 18,
                "humidity": 52,
                "wind_speed": 10,
                "condition": "Clear"
            }
            return Response(data)

class TwitterStatsView(APIView):
    def get(self, request):
        data = {
            "latest_tweet": "Building the Personal API Hub project! 🚀"
        }
        return Response(data)

class ProductivityStatsView(APIView):
    def get(self, request):
        data = {
            "score": 72
        }
        return Response(data)

class RecentActivityView(APIView):
    def get(self, request):
        data = [
            {"type": "commit", "content": "Merged pull request 'Feature Update'", "time": "41 hour ago"},
            {"type": "weather", "content": "Fetched weather data for Bengaluru", "time": "1 day ago"},
            {"type": "spotify", "content": "Listened to Blinding Lights", "time": "Just now"},
        ]
        return Response(data)
