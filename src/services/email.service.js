import transporter from "../config/email.js";
import env from "../config/env.js";

export const sendEmail = async ({ to, subject, text, html }) => {
  return await transporter.sendMail({
    from: env.email.from,
    to,
    subject,
    text,
    html,
  });
};
