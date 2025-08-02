async function sendEmail() {
  const email = document.getElementById("emailInput").value;
  const responseMessage = document.getElementById("responseMessage");

  if (!email) {
    responseMessage.textContent = "Please enter a valid email.";
    return;
  }

  try {
    const response = await fetch("http://127.0.0.1:5000/send", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email }),
    });

    const result = await response.json();
    responseMessage.textContent = result.message;
  } catch (error) {
    console.error("Error:", error);
    responseMessage.textContent = "Failed to connect to the server.";
  }
}
