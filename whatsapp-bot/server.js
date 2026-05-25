require("dotenv").config({ path: ".env.local" });

const express = require("express");
const axios = require("axios");

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 5000;

const sessions = {};

function sendWhatsAppMessage(to, message) {
  return axios.post(
    `https://graph.facebook.com/v22.0/${process.env.PHONE_NUMBER_ID}/messages`,
    {
      messaging_product: "whatsapp",
      to,
      text: {
        body: message,
      },
    },
    {
      headers: {
        Authorization: `Bearer ${process.env.WHATSAPP_TOKEN}`,
        "Content-Type": "application/json",
      },
    }
  );
}

/* VERIFY WEBHOOK */
app.get("/webhook", (req, res) => {
  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];

  if (mode && token === process.env.VERIFY_TOKEN) {
    return res.status(200).send(challenge);
  }

  res.sendStatus(403);
});

/* RECEIVE MESSAGES */
app.post("/webhook", async (req, res) => {
  try {
    const message =
      req.body.entry?.[0]?.changes?.[0]?.value?.messages?.[0];

    if (!message) {
      return res.sendStatus(200);
    }

    const from = message.from;
    const text = message.text?.body?.trim();

    if (!sessions[from]) {
      sessions[from] = {
        step: 0,
        data: {},
      };

      await sendWhatsAppMessage(
        from,
        `👋 Welcome to Shivasai AI Agent

What are you looking for?

1️⃣ Website / App
2️⃣ AI Automation
3️⃣ Product Collaboration
4️⃣ Other`
      );

      return res.sendStatus(200);
    }

    const session = sessions[from];

    switch (session.step) {
      case 0:
        session.data.service = text;
        session.step++;
        await sendWhatsAppMessage(from, "Great. What's your name?");
        break;

      case 1:
        session.data.name = text;
        session.step++;
        await sendWhatsAppMessage(
          from,
          "What's your expected budget?"
        );
        break;

      case 2:
        session.data.budget = text;
        session.step++;
        await sendWhatsAppMessage(
          from,
          "What's your expected timeline?"
        );
        break;

      case 3:
        session.data.timeline = text;
        session.step++;
        await sendWhatsAppMessage(
          from,
          "Share your email or preferred contact."
        );
        break;

      case 4:
        session.data.contact = text;

        const summary = `
🔥 NEW LEAD

Service: ${session.data.service}
Name: ${session.data.name}
Budget: ${session.data.budget}
Timeline: ${session.data.timeline}
Contact: ${session.data.contact}
`;

        console.log(summary);

        await sendWhatsAppMessage(
          from,
          `Perfect 🚀

Your request has been captured.

Shivasai will review this and connect soon.`
        );

        delete sessions[from];
        break;
    }

    res.sendStatus(200);
  } catch (error) {
    console.error(error.response?.data || error.message);
    res.sendStatus(500);
  }
});

app.listen(PORT, () => {
  console.log(`Bot running on port ${PORT}`);
});