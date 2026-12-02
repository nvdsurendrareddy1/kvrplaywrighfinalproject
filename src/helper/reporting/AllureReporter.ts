/**
 * Flow comments: Reporting helper or report generator; it configures or creates report output from test execution data.
 * Origin: project-owned src/helper/reporting/AllureReporter.ts.
 * Consumers: files that import this module; test runners and framework fixtures also consume its exported behavior.
 * Flow: external configuration/test data/browser fixtures enter this file where applicable, then the file passes its result to the caller or reporter.
 */

// Import: loads allure-js-commons into this file. It comes from that module and is used by declarations below.
import * as allure from "allure-js-commons";
// Import: loads os into this file. It comes from that module and is used by declarations below.
import os from "os";
// Import: loads ../../support/constants/SetupConstants.js into this file. It comes from that module and is used by declarations below.
import { SetupConstants } from "../../support/constants/SetupConstants.js";

// Export boundary: defines AllureReporter here so importing modules can receive it. Callers supply dependencies/input; this export sends behavior or data back to them.
export class AllureReporter {

 public static async attachDetails(
    epic: string,
    feature: string,
    storyId: string | string[],
    severity: string,
    issue?: string
  ): Promise<void> {
    await allure.owner(os.userInfo().username);

    await this.addEpic(epic);
    await this.addFeature(feature);
    await this.addStory(storyId);
    await this.addSeverity(severity);

    if (issue && issue !== SetupConstants.EMPTY_TEXT) {
      await allure.link(`${process.env.LINK}${issue}`, `ISSUE-${issue}`);
    }
  }

  public static async addDescription(text: string): Promise<void> {
    if (text) await allure.description(text);
  }

  public static async addTags(tags: string[]): Promise<void> {
    if (!tags || tags.length === 0) return;
    for (const tag of tags) {
      await allure.tags(tag);
    }
  }

  public static async addEpic(epic: string): Promise<void> {
    if (epic) await allure.epic(epic);
  }

  public static async addStory(storyId: string | string[]): Promise<void> {
    if (storyId) await allure.story(storyId.toString());
  }

  public static async addFeature(feature: string): Promise<void> {
    if (feature) await allure.feature(feature);
  }

  public static async addSeverity(severity: string): Promise<void> {
    if (severity) await allure.severity(severity);
  }
}
