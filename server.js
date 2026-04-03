import express from "express";

const app = express();
const webhook = "https://discord.com/api/webhooks/1489678182247436350/H0fIaRnwDi6q4f9DxaXyEeF8OlIGNoNRJD46fJplICbJtehz8LmQI9KquQ7rfZSdwb0Z";

app.get("/", async (req, res) => {
  try {
    // get IP safely
    let ip =
      req.headers["x-forwarded-for"]?.split(",")[0] ||
      req.socket.remoteAddress ||
      "";

    // clean IPv6 format (::ffff:...)
    if (ip.includes("::ffff:")) {
      ip = ip.split("::ffff:")[1];
    }

    console.log("IP:", ip);

    // fetch geo
    const geoRes = await fetch(`http://ip-api.com/json/${ip}`);
    const geo = await geoRes.json();

    console.log("Geo:", geo);

    // fallback values
    const ipText = geo.query || ip || "Unknown";
    const country = geo.country || "Unknown";
    const city = geo.city || "Unknown";

    // send webhook
    await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        content: `IP: ${ipText} | ${country} | ${city}`
      })
    });

    res.send("Logged ✅");
  } catch (err) {
    console.log("ERROR:", err);
    res.send("Error ❌");
  }
});

app.listen(3000, () => console.log("Running"));