// Your Move Exercise API: search exercises and print their video URLs.
// Node 18+ (built-in fetch), no dependencies.
// Usage: YMOVE_API_KEY=your_api_key node search-exercises.mjs "bench press"
const key = process.env.YMOVE_API_KEY;
if (!key) {
  console.error('Set YMOVE_API_KEY to your API key (get one at https://ymove.app/exercise-api)');
  process.exit(1);
}

const query = process.argv[2] ?? 'squat';
const url = new URL('https://exercise-api.ymove.app/api/v2/exercises');
url.searchParams.set('search', query);
url.searchParams.set('pageSize', '5');
url.searchParams.set('includeVideos', 'true');

const res = await fetch(url, { headers: { 'X-API-Key': key } });
if (!res.ok) {
  console.error(`HTTP ${res.status}: ${await res.text()}`);
  process.exit(1);
}

const { data, pagination } = await res.json();
console.log(`${pagination.total} exercises match "${query}", showing ${data.length}:\n`);
for (const ex of data) {
  console.log(`${ex.title} (${ex.muscleGroup}, ${ex.equipment}, ${ex.difficulty})`);
  console.log(`  video: ${ex.videoUrl ?? 'none'}`);
  console.log(`  thumbnail: ${ex.thumbnailUrl ?? 'none'}\n`);
}
