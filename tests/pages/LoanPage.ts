import {expect, Locator, Page} from '@playwright/test';

export class LoanPage {
    readonly page: Page;
    readonly applyButton: Locator;
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginContinueButton: Locator;
    readonly finalContinueButton: Locator;
    readonly finalOkButton:  Locator;
    readonly amountField: Locator;
    readonly amountError: Locator;
    readonly periodOptions: Locator;
    readonly imageButton1: Locator;
    readonly imageButton2: Locator;

    constructor(page: Page) {
        this.page = page;
        this.applyButton=page.getByTestId('id-small-loan-calculator-field-apply')
        this.usernameInput=page.getByTestId('login-popup-username-input');
        this.passwordInput=page.getByTestId('login-popup-password-input');
        this.loginContinueButton=page.getByTestId('login-popup-continue-button');
        this.finalContinueButton=page.getByTestId('final-page-continue-button');
        this.finalOkButton=page.getByTestId('final-page-success-ok-button');
        this.amountField=page.getByTestId('id-small-loan-calculator-field-amount');
        this.amountError=page.getByTestId('id-small-loan-calculator-field-error');
        this.periodOptions=page.locator('[data-testid^="ib-small-loan-calculator-button-period-option-"]');
        this.imageButton1=page.getByTestId('id-image-element-button-image-1');
        this.imageButton2=page.getByTestId('id-image-element-button-image-2');
    }
    async goto() {
        await this.page.goto('https://loan-app.tallinn-learning.ee/small-loan');
    }
    async clickApply() {
        await this.applyButton.click();
    }
    async fillLogin(username: string, password: string) {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
    }

    async clickContinue() {
        await this.loginContinueButton.click();
    }

    async clickFinalContinue() {
        await this.finalContinueButton.click();
    }

    async setAmount(amount: string) {
        await this.amountField.fill(amount);
    }

    async clickImageButton1() {
        await this.imageButton1.click();
    }

    async clickImageButton2() {
        await this.imageButton2.click();
    }
}