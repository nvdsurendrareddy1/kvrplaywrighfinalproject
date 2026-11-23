import { test } from '../../src/config/PageSetup.js';
import { LoginTestData } from '../../src/test-data/LoginTestData.js';
import * as allure from 'allure-js-commons';
import { Severity } from 'allure-js-commons';

test.describe('Login Validation @auth @regression', () => {
    test.beforeEach(async () => {
        await allure.epic('User Management');
        await allure.feature('Login');
        await allure.parentSuite('Authentication');
        await allure.suite('Login Validation');
    });

    test('Should show my account page for valid credentials @smoke', async ({ loginPage }) => {
        // Test-level Allure metadata
        await allure.story('Valid Credentials');
        await allure.severity(Severity.CRITICAL);
        await allure.owner('QA Automation Team');
        await allure.tags('smoke', 'login', 'valid-user');
        await allure.tms('TC-101', 'https://tutorialsninja.com/demo/');
        await allure.description(
            'Verifies that a registered user with valid credentials is authenticated and redirected to the My Account dashboard.'
        );

        // Log test parameters safely (password masked)
        await allure.parameter('Username', LoginTestData.VALID_USER.username);
        await allure.parameter('Password', LoginTestData.VALID_USER.password, { excluded: true });

        // Test execution steps
        await allure.step('Navigate to the Login page', async () => {
            await loginPage.navigateToLogin();
        });

        await allure.step(`Submit valid login credentials for "${LoginTestData.VALID_USER.username}"`, async () => {
            await loginPage.login(
                LoginTestData.VALID_USER.username,
                LoginTestData.VALID_USER.password
            );
        });
    });
});


/*import { test } from "../../src/config/PageSetup.js"
import { LoginTestData } from '../../src/test-data/LoginTestData.js';
import * as allure from 'allure-js-commons';

test.describe('Login Validation', () => {
    test("Should show my account page for valid credentials", async ({ loginPage }) => {
        await allure.epic('User Management');
        await allure.feature('Login');
        await allure.story('Valid Credentials');
        await allure.severity('critical');
        await allure.owner('QA Automation Team');
        await loginPage.navigateToLogin();
        await loginPage.login(LoginTestData.VALID_USER.username, LoginTestData.VALID_USER.password);
    });
})*/