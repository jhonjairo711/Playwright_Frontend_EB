import { test, expect } from '@playwright/test';

test('Failed login with invalid credentials', async ({ page }) => {
  // Navigate to the hotel application
  await page.goto('https://demos.devexpress.com/rwa/dxhotels/');

  // Click on login button
  await page.locator('#HeaderControl_Login_CD span').click();

  // Fill email field with invalid credentials
  await page.locator('#HeaderControl_LogonControl_LoginFormLayout_txtEmail_I').click();
  await page.locator('#HeaderControl_LogonControl_LoginFormLayout_txtEmail_I').fill('failed@mail.com');

  // Fill password field
  await page.locator('#HeaderControl_LogonControl_LoginFormLayout_txtPassword_I_CLND').click();
  await page.locator('#HeaderControl_LogonControl_LoginFormLayout_txtPassword_I').fill('juanes111');

  // Fill captcha field
  await page.locator('#HeaderControl_LogonControl_LoginFormLayout_Captcha_TB_I').click();
  await page.locator('#HeaderControl_LogonControl_LoginFormLayout_Captcha_TB_I').fill('23ssa1');

  // Submit login form
  await page.locator('#HeaderControl_LogonControl_btnLoginNow_CD').click();

  // Verify that login failed and email field is still visible (form not submitted)
  await expect(page.locator('#HeaderControl_LogonControl_LoginFormLayout_txtEmail_I')).toBeVisible();
});