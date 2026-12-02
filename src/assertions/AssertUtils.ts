// Centralized assertion utility class for Playwright tests
// Generic File
// No Hardcode value

import { expect } from "@playwright/test";
//import { Logger } from '../logger/Logger.js';

export class AssertUtils {

  public assertTrue(
    condition: boolean,
    description: string,
    softAssert = false
  ): void {

    if (softAssert) {
      expect.soft(
        condition,
        `${description} | Expected: true, Actual: ${condition}`
      ).toBe(true);
    } else {
      expect(
        condition,
        `${description} | Expected: true, Actual: ${condition}`
      ).toBe(true);
    }
  }

  public assertFalse(
    condition: boolean,
    description: string,
    softAssert = false
  ): void {
    if (softAssert) {
      expect.soft(
        condition,
        `${description} | Expected: false, Actual: ${condition}`
      ).toBe(false);
    } else {
      expect(
        condition,
        `${description} | Expected: false, Actual: ${condition}`
      ).toBe(false);
    }
  }

  public assertContains(
    actual: string,
    expected: string,
    description: string,
    softAssert = false
  ): void {
    if (softAssert) {
      expect.soft(actual, description).toContain(expected);
    } else {
      expect(actual, description).toContain(expected);
    }
  }

  public assertEquals<T>(
    actual: T,
    expected: T,
    description: string,
    softAssert = false
  ): void {
    if (softAssert) {
      expect.soft(actual, description).toBe(expected);
    } else {
      expect(actual, description).toBe(expected);
    }
  }

  public assertNotEquals<T>(
    actual: T,
    expected: T,
    description: string,
    softAssert = false
  ): void {
    if (softAssert) {
      expect.soft<unknown>(actual, description).not.toEqual(expected);
    } else {
      expect(actual, description).not.toBe(expected);
    }
  }
}



/*import { expect } from "@playwright/test";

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
}*/