import fs from 'fs';
import path from 'path';
import type { FullConfig } from '@playwright/test';
import { Logger } from '../utils/logger.js';
import { SetupConstants } from './constants/SetupConstants.js';

export default async function globalSetup(config: FullConfig): Promise<void> {
    const env = (process.env.ENV || 'qa').toUpperCase();
    const baseURL =
        config.projects[0]?.use?.baseURL ||
        process.env.BASE_URL ||
        'https://tutorialsninja.com/demo/';

    const logDir = SetupConstants.LOG_FOLDER_PATH || 'test-results/logs';
    if (!fs.existsSync(logDir)) {
        fs.mkdirSync(logDir, { recursive: true });
    }

    Logger.initTestSuite(`Playwright Automation Suite [${env}]`);
    Logger.info(`Target Base URL : ${baseURL}`);
    Logger.info(`Configured Workers: ${config.workers}`);
    Logger.info(`Log Directory     : ${path.resolve(logDir)}`);
}




/*import { Logger } from '../utils/logger.js';

export default async function globalSetup(): Promise<void> {
    const env = (process.env.ENV || 'qa').toUpperCase();
    Logger.initTestSuite(`Playwright Automation Suite [${env}]`);
}*/