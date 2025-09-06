// Student - QR Attendance
function markAttendanceQR() {
  const code = document.getElementById("qrInput").value;
  const result = document.getElementById("qrResult");
  if (code === "12345") {
    result.textContent = "Attendance marked ✅";
    result.style.color = "green";
  } else {
    result.textContent = "Invalid QR ❌";
    result.style.color = "red";
  }
}

// Student - Face Verification (Mock)
function verifyFace() {
  const file = document.getElementById("faceUpload").files[0];
  const result = document.getElementById("faceResult");
  if (file) {
    result.textContent = "Face Verified ✅";
    result.style.color = "green";
  } else {
    result.textContent = "Upload a photo ❌";
    result.style.color = "red";
  }
}

// Student - Biometric (Mock)
function mockBiometric() {
  const result = document.getElementById("bioResult");
  const success = Math.random() > 0.3;
  result.textContent = success ? "Biometric Verified ✅" : "Scan Failed ❌";
  result.style.color = success ? "green" : "red";
}

// Faculty - Generate QR
function generateQR() {
  const qr = Math.floor(Math.random() * 90000) + 10000;
  document.getElementById("qrCode").textContent = "Generated QR: " + qr;
}

// Admin - Chart.js Attendance Chart
window.onload = function() {
  const chartCanvas = document.getElementById("attendanceChart");
  if (chartCanvas) {
    new Chart(chartCanvas, {
      type: 'bar',
      data: {
        labels: ["John", "Mary", "Ravi", "Priya", "Rahul"],
        datasets: [{
          label: 'Attendance %',
          data: [85, 92, 70, 68, 65],
          backgroundColor: ['#4caf50', '#2196f3', '#ff9800', '#f44336', '#f44336']
        }]
      }
    });
  }
};
