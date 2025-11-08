// Handles user input and sends it to the server
document.getElementById("submitBtn").addEventListener("click", async () => {
  const feedback = document.getElementById("feedbackInput").value;
  if (!feedback.trim()) {
    alert("Please enter some feedback!");
    return;
  }

  const response = await fetch("/analyze", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ feedback }),
  });

  const data = await response.json();
  document.getElementById("resultBox").innerText = data.result;
});
