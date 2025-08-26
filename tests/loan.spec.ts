import { test, expect } from '@playwright/test';
import { LoanPage} from "./pages/LoanPage";

let loanPage: LoanPage;
test.beforeEach(async ({ page }) => {
    loanPage = new LoanPage(page);
    await loanPage.goto();
});
test('Loan Flow- continue button is disabled', async ({ page }) => {
    await loanPage.clickApply();
    await expect (loanPage.loginContinueButton).toBeDisabled()
});
test('Loan Flow- user can click continue button after filling username and password', async ({ page }) => {
    await loanPage.clickApply();
    await loanPage.fillLogin('test','test');
    await loanPage.clickContinue();
    await loanPage.clickFinalContinue();
    await expect(loanPage.finalOkButton).toBeEnabled();
});

test('Loan Flow- loan amount out of boundaries value', async ({ page }) => {
   await loanPage.goto();
   await loanPage.clickApply();
    await loanPage.setAmount('499');
    await expect(loanPage.amountError).toBeVisible();

    await loanPage.setAmount('5000');
    await expect (loanPage.amountError).toBeHidden();

    await loanPage.setAmount('10001');
    await expect(loanPage.amountError).toBeVisible();

});

test('Loan Flow- verify scroll action', async ({ page }) => {
    await loanPage.clickImageButton1();
    await expect(loanPage.amountField).toBeInViewport();
    await loanPage.clickImageButton2();
    await expect (loanPage.amountField).toBeInViewport();
});

test('Loan Flow- Verify period options', async ({ page }) => {
    expect (await loanPage.periodOptions.count()).toBe(7);
});