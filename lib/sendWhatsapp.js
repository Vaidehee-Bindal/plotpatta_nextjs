export async function sendWhatsApp(to, message) {
  try {
    await fetch(
      "https://api.plotpatta.com/functions/v1/send-whatsapp",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ to, message }),
      }
    );
  } catch (err) {
    console.error("WhatsApp failed", err);
  }
}



