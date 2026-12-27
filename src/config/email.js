import nodemailer from "nodemailer";
import env from "./env.js";

const transporter = nodemailer.createTransport({
  host: env.email.host,
  port: env.email.port,
  secure: env.email.secure,

  ...(env.email.user && env.email.password
    ? {
        auth: {
          user: env.email.user,
          pass: env.email.password,
        },
      }
    : {}),
});

export default transporter;
