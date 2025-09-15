const currentNumberElement = document.getElementById("current-number");
const yourNumberElement = document.getElementById("your-number");
const takeNumberButton = document.getElementById("take-number");

// Connect to the WebSocket server
const socket = new WebSocket("ws://localhost:8003");

// Listen for messages from the server
socket.onmessage = (event) => {
  const data = JSON.parse(event.data);

  if (data.type === "currentNumber") {
    // Update the "Please take a number" field
    currentNumberElement.textContent = data.number;
  }

  if (data.type === "updateQueue") {
    // Update the "Please take a number" field with the new number
    currentNumberElement.textContent = data.currentNumber;
  }
};

// Handle button click
takeNumberButton.addEventListener("click", () => {
  const number = currentNumberElement.textContent;
  yourNumberElement.textContent = number;

  // Send the selected number to the server
  socket.send(JSON.stringify({ type: "takeNumber", number: parseInt(number) }));
});
