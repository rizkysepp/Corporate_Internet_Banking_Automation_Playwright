import { test, expect } from 'playwright/test'

test('Automation test CIB SIT BAU ENV', async ({ page }) => {

    await page.goto('https://sit-bau-cib.ccubank.com.kh/corporate/#!/login', { waitUntil: 'domcontentloaded' });

    await expect(page.locator('//input[@placeholder="Enter your Corporate ID"]')).toBeVisible({ timeout: 60000 });
    await expect(page.locator('h2')).toHaveText('Corporate Internet Banking');

    await page.locator('//input[@placeholder="Enter your Corporate ID"]').fill(process.env.CIB_CORP_ID);
    await expect(page.locator('//input[@placeholder="Enter your Corporate ID"]')).toHaveValue(process.env.CIB_CORP_ID);

    await page.locator('//input[@id="userId-field"]').fill(process.env.CIB_USER_ID);
    await expect(page.locator('//input[@id="userId-field"]')).toHaveValue(process.env.CIB_USER_ID);

    await page.locator('//input[@id="password-field"]').fill(process.env.CIB_PASSWORD);
    await expect(page.locator('//input[@id="password-field"]')).toHaveValue(process.env.CIB_PASSWORD);

    await page.locator('//button[@data-id="btnLogin"]').click();
    await page.locator('//button[contains(text(),"Request OTP")]')
    .filter({ visible: true })
    .click();
    await page.pause();
    await page.locator("//span[@class='ng-binding' and text()='Submit']")
    .click();
        // Handle wrong TAC alert if it appears
        const alertVisible = await page.locator('//p[@class="ng-binding" and text()="SMS Verification Failed"]')
        .isVisible({ timeout: 2000 }).catch(() => false);
        if (alertVisible) {
            // Click OK button on alert
            await page.locator('//button[@class="md-primary md-button md-ink-ripple"]').click();
            console.log('SMS Verification Failed alert detected and handled.');
        } else {
            console.log('No SMS Verification Failed alert. Proceeding...');
        }
    await expect(page).toHaveURL('https://sit-bau-cib.ccubank.com.kh/corporate/#!/secure/dashboard');

    await page.locator('//a[@class="dropdown-toggle ng-binding ng-scope" and text()="My Task "]').click();
    await page.locator('//span[@class="url-menu ng-binding" and text()="Buyer Task"]').click();

    await expect(page).toHaveURL(/buyer/);
    await page.locator('(//span[@class="select2-arrow ui-select-toggle"])[2]').click();

    await page.locator('//span[@class="ng-binding ng-scope" and text()="Custom"]').click();
    await page.locator('(//button[@class="md-datepicker-button md-icon-button md-button md-ink-ripple"])[1]').click();

    await page.locator('//td[contains(@aria-label,"May 1 2026")]').click();
    await page.locator('(//span[@class="select2-chosen" and text()="All"])[2]').click();

    await page.getByText('Approver Task').click();
    await expect(page.locator('//button[@class="btn btn-primary ng-binding"]')).toBeVisible();

    await page.getByText('Apply').click();
    await expect(page.locator('//div[@class="table-scroll-container table-vs-repeat-container clearfix"]')).toBeVisible();
    
    
    await page.pause();
});
