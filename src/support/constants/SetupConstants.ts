export class SetupConstants {

    // ========================================================
    // APPLICATION CONFIGURATION
    // ========================================================

    // Application base URL
    static readonly BASE_URL = process.env.BASE_URL ?? 'https://tutorialsninja.com/demo/';

    // Application name
    static readonly APPLICATION_NAME = 'Tutorials Ninja';

    // Application environment
    static readonly ENVIRONMENT = process.env.TEST_ENV ?? 'QA';

    // ========================================================
    // BROWSER CONFIGURATION
    // ========================================================

    // Default browser
    static readonly DEFAULT_BROWSER = 'chromium';

    // Browser execution mode
    static readonly HEADLESS = process.env.HEADLESS !== 'false';

    // Browser viewport width
    static readonly VIEWPORT_WIDTH = 1920;

    // Browser viewport height
    static readonly VIEWPORT_HEIGHT = 1080;

    // ========================================================
    // TIMEOUT CONFIGURATION (MILLISECONDS)
    // ========================================================

    // Default test timeout
    static readonly TEST_TIMEOUT = 30_000;

    // Default assertion timeout
    static readonly EXPECT_TIMEOUT = 5_000;

    // Default navigation timeout
    static readonly NAVIGATION_TIMEOUT = 30_000;

    // Default action timeout
    static readonly ACTION_TIMEOUT = 15_000;

    // ========================================================
    // RETRY CONFIGURATION
    // ========================================================

    // Number of retries in local execution
    static readonly LOCAL_RETRIES = 0;

    // Number of retries in CI execution
    static readonly CI_RETRIES = 2;

    // ========================================================
    // WORKER CONFIGURATION
    // ========================================================

    // Local execution workers
    static readonly LOCAL_WORKERS = 2;

    // CI execution workers
    static readonly CI_WORKERS = 1;

    // ========================================================
    // REPORT CONFIGURATION
    // ========================================================

    // Allure results directory
    static readonly ALLURE_RESULTS_DIR = 'allure-results';

    // Allure HTML report directory
    static readonly ALLURE_REPORT_DIR = 'allure-report';

    // Playwright HTML report directory
    static readonly PLAYWRIGHT_REPORT_DIR = 'playwright-report';

    // ========================================================
    // TEST DATA CONFIGURATION
    // ========================================================

    // Test data directory
    static readonly TEST_DATA_DIR = 'test-data';

    // JSON test data file
    static readonly TEST_DATA_FILE = 'test-data/testData.json';

    // ========================================================
    // SCREENSHOT CONFIGURATION
    // ========================================================

    // Screenshot directory
    static readonly SCREENSHOT_DIR = 'screenshots';

    // Screenshot format
    static readonly SCREENSHOT_FORMAT = 'png';

    // ========================================================
    // LOG CONFIGURATION
    // ========================================================

    // Log directory
    static readonly LOG_DIR = 'logs';

    // Log file name
    static readonly LOG_FILE_NAME = 'automation.log';

    // ========================================================
    // EXECUTION CONFIGURATION
    // ========================================================

    // CI environment detection
    static readonly IS_CI = !!process.env.CI;

    // Execution mode
    static readonly EXECUTION_MODE = this.IS_CI ? 'CI' : 'LOCAL';

    // ========================================================
    // COMMON TEXT CONSTANTS
    // ========================================================

    // Empty string
    static readonly EMPTY_TEXT = '';

    // Single space
    static readonly SPACE = ' ';

    // New line
    static readonly NEW_LINE = '\n';

    // Default placeholder
    static readonly DEFAULT_PLACEHOLDER = '';

    // Null value
    static readonly NULL_VALUE = null;


    // ========================================================
    // LOGGER CONFIGURATION
    // ========================================================

    // Log directory
    static readonly LOG_FOLDER_PATH = 'logs';

    // Default logging level
    static readonly INFO = 'info';

    // Log separator
    static readonly LOGGER_LINE_SEPARATOR =
        '============================================================';
}
