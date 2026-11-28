import nodemailer from "nodemailer";

const emailPattern = /^\S+@\S+\.\S+$/;

export async function POST(request: Request) {
  let data: unknown;
  try {
    data = await request.json();
  } catch {
    return Response.json({ error: "The message could not be read." }, { status: 400 });
  }

  if (!data || typeof data !== "object") {
    return Response.json({ error: "The message could not be read." }, { status: 400 });
  }

  const fields = data as Record<string, unknown>;
  const name = typeof fields.name === "string" ? fields.name.trim() : "";
  const email = typeof fields.email === "string" ? fields.email.trim() : "";
  const business = typeof fields.business === "string" ? fields.business.trim() : "";
  const budget = typeof fields.budget === "string" ? fields.budget.trim() : "";
  const message = typeof fields.message === "string" ? fields.message.trim() : "";

  if (!name || !emailPattern.test(email) || !business || !message) {
    return Response.json(
      { error: "Please fill in your name, a valid email, a business type and a message." },
      { status: 400 },
    );
  }

  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const to = process.env.NOTIFY_EMAIL;
  const port = Number(process.env.SMTP_PORT ?? 465);

  if (!host || !user || !pass || !to) {
    return Response.json(
      { error: "The message could not be sent. Please try again in a moment." },
      { status: 500 },
    );
  }

  try {
    const transport = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
    });

    await transport.sendMail({
      from: `Berry Studio <${user}>`,
      to,
      replyTo: email,
      subject: `New project: ${business} - ${name}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Business type: ${business}`,
        `Budget: ${budget || "not specified"}`,
        "",
        message,
      ].join("\n"),
    });
  } catch {
    return Response.json(
      { error: "The message could not be sent. Please try again in a moment." },
      { status: 502 },
    );
  }

  return Response.json({ ok: true });
}
