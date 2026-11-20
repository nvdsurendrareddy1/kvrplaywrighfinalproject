import type { PageActions } from '../helper/actions/PageActions.js';
import { HomePage } from '../pages/HomePage.js';
import { LoginPage } from '../pages/LoginPage.js';

export interface PageFixtureType {
    loginPage: LoginPage;
    homePage: HomePage;
}

export function createPageFixtures(actions: PageActions): PageFixtureType {
    return {
        loginPage: new LoginPage(actions),
        homePage: new HomePage(actions),
    };
}
