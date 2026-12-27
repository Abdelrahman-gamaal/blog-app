import "dotenv/config";
const port = Number(process.env.SERVER_PORT || 3000);

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("SERVER_PORT must be an integer between 1 and 65535");
}
const databasePort = Number(process.env.DB_PORT || 3306);

if (
  !Number.isInteger(databasePort) ||
  databasePort < 1 ||
  databasePort > 65535
) {
  throw new Error("DB_PORT must be an integer between 1 and 65535");
}

const nodeEnv = process.env.NODE_ENV || "development";

const allowedEnvironments = ["development", "production", "test"];

if (!allowedEnvironments.includes(nodeEnv)) {
  throw new Error(`NODE_ENV must be one of: ${allowedEnvironments.join(", ")}`);
}

const otpSecret = process.env.OTP_SECRET;

if (!otpSecret || !/^[a-fA-F0-9]{64}$/.test(otpSecret)) {
  throw new Error("OTP_SECRET must be a valid 32-byte hex key");
}

const smtpPort = Number(process.env.SMTP_PORT || 1025);

if (!Number.isInteger(smtpPort) || smtpPort < 1 || smtpPort > 65535) {
  throw new Error("SMTP_PORT must be a valid port");
}

const smtpSecure = process.env.SMTP_SECURE || "false";

if (!["true", "false"].includes(smtpSecure)) {
  throw new Error("SMTP_SECURE must be true or false");
}

const env = {
  nodeEnv,
  port,

  database: {
    host: process.env.DB_HOST,
    port: databasePort,
    name: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
  },
  redis: {
    url: process.env.REDIS_URL,
  },
  email: {
    host: process.env.SMTP_HOST,
    port: smtpPort,
    secure: smtpSecure === "true",
    user: process.env.SMTP_USER,
    password: process.env.SMTP_PASSWORD,
    from: process.env.EMAIL_FROM,
  },
  otp: {
    secret: otpSecret,
  },

  jwtSecret: process.env.JWT_SECRET,
};

export default env;
