#!/usr/bin/env bash
# Your Move Exercise API: curl examples.
# Usage: YMOVE_API_KEY=your_api_key ./curl.sh
set -euo pipefail
: "${YMOVE_API_KEY:?Set YMOVE_API_KEY to your API key (get one at https://ymove.app/exercise-api)}"
BASE="https://exercise-api.ymove.app/api/v2"

# 1. Search exercises by title, with video URLs
curl -s -H "X-API-Key: $YMOVE_API_KEY" "$BASE/exercises?search=bench%20press&pageSize=3&includeVideos=true"
echo

# 2. Filter by muscle group and equipment
curl -s -H "X-API-Key: $YMOVE_API_KEY" "$BASE/exercises?muscleGroup=chest&equipment=dumbbell&pageSize=5"
echo

# 3. One exercise by slug
curl -s -H "X-API-Key: $YMOVE_API_KEY" "$BASE/exercises/barbell-bench-press"
echo

# 4. Generate a workout
curl -s -H "X-API-Key: $YMOVE_API_KEY" "$BASE/workouts/generate?muscleGroup=chest&difficulty=intermediate&exerciseCount=6"
echo
