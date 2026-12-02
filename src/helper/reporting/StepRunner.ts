import { test } from '@playwright/test';
import { Logger } from '../../utils/logger.js';

export class StepRunner {
    static async run<T>(title: string, fn: () => Promise<T>): Promise<T> {
        Logger.step(title);
        return await test.step(title, async () => {
            try {
                return await fn();
            } catch (error) {
                Logger.error(
                    error instanceof Error ? error : `Step failed: ${title} - ${String(error)}`
                );
                throw error;
            }
        });
    }
}