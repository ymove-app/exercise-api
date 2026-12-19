"""Your Move Exercise API: generate a workout and print it.

Python 3.8+, standard library only.
Usage: YMOVE_API_KEY=your_api_key python generate_workout.py chest
"""
import json
import os
import sys
import urllib.parse
import urllib.request

key = os.environ.get("YMOVE_API_KEY")
if not key:
    sys.exit("Set YMOVE_API_KEY to your API key (get one at https://ymove.app/exercise-api)")

muscle = sys.argv[1] if len(sys.argv) > 1 else "chest"
params = urllib.parse.urlencode({
    "muscleGroup": muscle,
    "difficulty": "intermediate",
    "exerciseCount": 6,
    "includeVideos": "true",
})
req = urllib.request.Request(
    f"https://exercise-api.ymove.app/api/v2/workouts/generate?{params}",
    headers={"X-API-Key": key},
)
with urllib.request.urlopen(req, timeout=30) as res:
    workout = json.load(res)["data"]

print(f"{workout['name']} ({workout.get('estimatedMinutes', '?')} min)\n")
for item in workout["exercises"]:
    ex = item.get("exercise", item)
    sets = item.get("sets", "")
    reps = item.get("reps", "")
    print(f"- {ex['title']}: {sets} x {reps}")
    if ex.get("videoUrl"):
        print(f"  {ex['videoUrl']}")
