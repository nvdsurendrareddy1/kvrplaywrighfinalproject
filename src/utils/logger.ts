import fs from 'fs';
import path from 'path';
import winston from 'winston';
import { SetupConstants } from '../support/constants/SetupConstants.js';
import type { TransformableInfo } from 'logform';

const logDir = SetupConstants.LOG_FOLDER_PATH || 'test-results/logs';
if (!fs.existsSync(logDir)) {
    fs.mkdirSync(logDir, { recursive: true });
}

const getLocalTimestamp = (): string => {
    const now = new Date();
    const pad = (n: number) => String(n).padStart(2, '0');

    const date = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}`;
    const time = `${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}`;

    return `${date}T${time}`;
};

const currentTimeStamp = getLocalTimestamp();

const colorizer = winston.format.colorize();

const baseFormat = winston.format.combine(
    winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    winston.format.errors({ stack: true })
);

const consoleFormat = winston.format.combine(
    baseFormat,
    winston.format.printf(({ timestamp, level, message, stack }: TransformableInfo) => {
        const coloredLevel = colorizer.colorize(level, level.toUpperCase());
        return `${timestamp} [${coloredLevel}]: ${stack || message}`;
    })
);

const fileFormat = winston.format.combine(
    baseFormat,
    winston.format.printf(({ timestamp, level, message, stack }: TransformableInfo) => {
        return `${timestamp} [${level.toUpperCase()}]: ${stack || message}`;
    })
);

export class Logger {
    private static readonly logger = winston.createLogger({
        level: 'debug',
        transports: [
            new winston.transports.Console({
                level: process.env.LOG_LEVEL || SetupConstants.INFO,
                format: consoleFormat,
            }),
            new winston.transports.File({
                filename: path.join(logDir, `testLog_${currentTimeStamp}.log`),
                level: 'debug',
                format: fileFormat,
            }),
        ],
    });

    static debug(message: string): void {
        this.logger.debug(message);
    }

    static info(message: string): void {
        this.logger.info(message);
    }

    static warn(message: string): void {
        this.logger.warn(message);
    }

    static error(message: string | Error): void {
        if (message instanceof Error) {
            this.logger.error(message.message, { stack: message.stack });
        } else {
            this.logger.error(message);
        }
    }

    static step(message: string): void {
        this.logger.info(`[STEP] ${message}`);
    }

    static initTestSuite(name: string): void {
        this.logger.info(`=== Starting Test Suite: ${name} ===`);
    }

    static termTestSuite(name: string): void {
        this.logger.info(`=== Completed Test Suite: ${name} ===`);
        this.logger.info(SetupConstants.LOGGER_LINE_SEPARATOR);
    }

    static initTest(name: string): void {
        this.logger.info(`-- Start Test: ${name}`);
    }

    static termTest(name: string): void {
        this.logger.info(`-- End Test: ${name}`);
        this.logger.info(SetupConstants.LOGGER_LINE_SEPARATOR);
    }
}




/*import winston from 'winston';

export const createLogger = (scope: string) => {
    return winston.createLogger({
        level: process.env.LOG_LEVEL || 'info',
        format: winston.format.combine(
            winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
            winston.format.printf(({ timestamp, level, message }) => {
                return `[${timestamp}] [${level.toUpperCase()}] [${scope}]: ${message}`;
            })
        ),
        transports: [
            new winston.transports.Console(),
            new winston.transports.File({ filename: 'test-results/logs/execution.log' })
        ],
    });
};*/
