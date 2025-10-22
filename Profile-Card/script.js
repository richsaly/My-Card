// Select the time display element
const timeEl = document.getElementById("user-time");

// Function to update time in milliseconds
function updateTime() {
  timeEl.textContent = Date.now();
}

// Update time immediately and then every 1 second
updateTime();
setInterval(updateTime, 1000);
