// Centralized assertion utility class for Playwright tests
// Generic File
// No Hardcode value
import { expect } from "@playwright/test";

export class AssertUtils {

  public static async assertEquals(actual: string, expected: string, message?: string): Promise<void> {
    expect(actual, message).toBe(expected);
  }

  public static async assertContains(actual: string, expected: string, message?: string): Promise<void> {
    expect(actual, message).toContain(expected);
  }

  public static async assertNotEquals(actual: string, expected: string, message?: string): Promise<void> {
    expect(actual, message).not.toBe(expected);
  }

  public static async assertTrue(condition: boolean, description: string): Promise<void> {
    expect(condition, description);
  }
}