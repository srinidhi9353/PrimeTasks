const winston = require("winston");
const path = require("path");
const { mkdirSync } = require("fs");

const logsDir = path.join(__dirname, "../../logs");
try { mkdirSync(logsDir, { recursive: true }); } catch (_) { }

const { combine, timestamp, errors, json, colorize, simple } = winston.format;

const logger = winston.createLogger({
    level: "info",
    format: combine(timestamp(), errors({ stack: true }), json()),
    transports: [
        new winston.transports.File({
            filename: path.join(logsDir, "error.log"),
            level: "error",
        }),
        new winston.transports.File({
            filename: path.join(logsDir, "combined.log"),
        }),
    ],
});

if (process.env.NODE_ENV !== "production") {
    logger.add(
        new winston.transports.Console({
            format: combine(colorize(), simple()),
        })
    );
}

module.exports = logger;
