import type { FullConfig } from '@playwright/test';
import { Logger } from '../utils/logger.js';

export default async function globalTeardown(_config: FullConfig): Promise<void> {
    const env = (process.env.ENV || 'qa').toUpperCase();
    Logger.info('Performing global teardown cleanup...');
    Logger.termTestSuite(`Playwright Automation Suite [${env}]`);
}




/*import { Logger } from '../utils/logger.js';

export default async function globalTeardown(): Promise<void> {
    const env = (process.env.ENV || 'qa').toUpperCase();
    Logger.termTestSuite(`Playwright Automation Suite [${env}]`);
}*/