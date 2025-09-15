const nextPatientNumberElement = document.getElementById("next-patient-number");
const callPatientButton = document.getElementById("call-patient");

// Connect to the WebSocket server
const socket = new WebSocket("ws://localhost:8003");

// Listen for messages from the server
socket.onmessage = (event) => {
  const data = JSON.parse(event.data);

  if (data.type === "updateQueue") {
    // Update the next patient number in line
    nextPatientNumberElement.textContent =
      data.queue.length > 0 ? data.queue[0] : "--";
  }
};

// Handle "Call Patient" button click
callPatientButton.addEventListener("click", () => {
  socket.send(JSON.stringify({ type: "callNext" })); // Notify server to dequeue the next patient
});
