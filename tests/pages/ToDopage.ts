import { expect, Page } from '@playwright/test';

export class TodoPage {
    readonly page: Page;

    readonly input;
    readonly todoLabel;
    readonly todoToggle;
    readonly todoItem;
    readonly clearCompletedButton;
    readonly filterCompleted;
    readonly filterActive;
    readonly filterAll;


    constructor(page: Page) {
     this.page = page;
     this.input= page.getByTestId('text-input');
     this.todoLabel= page.getByTestId('todo-item-label');
     this.todoToggle= page.getByTestId('todo-item-toggle');
     this.todoItem= page.getByTestId('todo-item');
     this.clearCompletedButton= page.getByText('Clear completed');
     this.filterCompleted= page.getByRole('link', { name: ' Completed' });
     this.filterActive= page.getByRole('link', { name: 'Active' });
     this.filterAll= page.getByRole('link', { name: 'All' });


    }
    async goto() {
        await this.page.goto('https://todo-app.tallinn-learning.ee/');
    }
    async addTodo(text: string) {
        await this.input.fill(text);
        await this.input.press('Enter');
    }
    async toggleTodo() {
        await this.todoToggle.click();
    }

    async hoverTodo() {
        await this.todoLabel.hover();
    }

    async clickTodo() {
        await this.todoLabel.click();
    }

    async getTodoCount() {
        return await this.page.getByTestId('todo-item-label').count();
    }

    async expectTodoCompleted() {
        await expect(this.todoItem).toHaveClass(/completed/);
    }

    async clearCompleted() {
        await this.clearCompletedButton.click();
    }

    async showAll() {
        await this.filterAll.click();
    }

    async showActive() {
        await this.filterActive.click();
    }

    async showCompleted() {
        await this.filterCompleted.click();
    }
}