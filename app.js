let mediaRecorder;
let recordedChunks = [];
let currentStream = null;

async function startNewRecording() {
  const orderId = document.getElementById("orderInput").value.trim();
  const type = document.getElementById("typeSelect").value;

  if (!orderId) {
    alert("Please enter or scan Order ID");
    return;
  }

  // Stop previous recording if running
  if (mediaRecorder && mediaRecorder.state !== "inactive") {
    mediaRecorder.stop();
  }

  // Start new stream
  if (currentStream) {
    currentStream.getTracks().forEach(track => track.stop());
  }

  const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
  currentStream = stream;
  document.getElementById("preview").srcObject = stream;

  recordedChunks = [];

  mediaRecorder = new MediaRecorder(stream);
  mediaRecorder.ondataavailable = function (e) {
    if (e.data.size > 0) recordedChunks.push(e.data);
  };

  mediaRecorder.onstop = function () {
    const blob = new Blob(recordedChunks, { type: "video/webm" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${orderId}_${type}.webm`;
    a.click();
  };

  mediaRecorder.start();
}