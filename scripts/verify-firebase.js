async function checkRealtimeDatabase() {
  console.log("Checking Realtime Database (RTDB)...");
  try {
    const res = await fetch("https://notionbay-e5aa5-default-rtdb.firebaseio.com/roadmaps.json");
    console.log("RTDB HTTP Status:", res.status);
    const data = await res.json();
    if (data && typeof data === 'object') {
      const keys = Object.keys(data);
      console.log(`Found ${keys.length} keys in RTDB roadmaps:`, keys);
      keys.forEach(k => {
        if (data[k] && data[k].units) {
          console.log(`  - ${k}: ${data[k].title} (${data[k].units.length} units)`);
        } else {
          console.log(`  - ${k}: no units object found`);
        }
      });
      return keys.length;
    } else {
      console.log("RTDB Response body:", data);
    }
  } catch (e) {
    console.error("RTDB Check error:", e.message);
  }
  return 0;
}

checkRealtimeDatabase();
