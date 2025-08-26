import { test, expect } from '@playwright/test';
import { TodoPage} from "./pages/ToDopage";

test.beforeEach(async ({ page }) => {
  const todoPage= new TodoPage(page);
  await todoPage.goto();
});



test('create one  todo item', async ({ page }) => {
  const todoPage= new TodoPage(page);
  await todoPage.addTodo('Test todo item 1');
  await expect(todoPage.todoLabel).toBeVisible();

});
test('create two todo items', async ({ page }) => {
  const todoPage= new TodoPage(page);
  await todoPage.addTodo('Test todo item 1');
  await todoPage.addTodo('Test todo item 2');
  expect (await todoPage.getTodoCount()).toBe(2)
});
test('create item and activate it', async ({ page }) => {
  const todoPage= new TodoPage(page);
  await todoPage.addTodo('Test todo item 1');
  await todoPage.toggleTodo();
  await todoPage.expectTodoCompleted();
});
test('create item and delete it', async ({ page }) => {
  const todoPage= new TodoPage(page);
  await todoPage.addTodo('Test todo item 1');
  await todoPage.hoverTodo();
  await todoPage.clickTodo()
});

test('create  two items, activate one then click Clear completed', async ({ page }) => {
  const todoPage= new TodoPage(page);
  await todoPage.addTodo('Test todo item 1');
  await todoPage.toggleTodo();
  await todoPage.addTodo('Test todo item 2');
  expect (await todoPage.getTodoCount()).toBe(2);
  await todoPage.clearCompleted();
  expect (await todoPage.getTodoCount()).toBe(1);

});
test('create two items, activate one then click completed', async ({ page }) => {
  const todoPage= new TodoPage(page);
  await todoPage.addTodo('Test todo item 1');
  await todoPage.toggleTodo();
  await todoPage.addTodo('Test todo item 2');
  expect (await todoPage.getTodoCount()).toBe(2);
  await todoPage.showCompleted();
  expect (await todoPage.getTodoCount()).toBe(1);

});
test('create item and check that this item has status Active', async ({ page }) => {
  const todoPage= new TodoPage(page);
  await todoPage.addTodo('Test todo item 1');
  await todoPage.showActive();
  expect(await todoPage.getTodoCount()).toBe(1);

});
test('create two items,completed one item and check that all items are visible with status All', async ({ page }) => {
  const todoPage= new TodoPage(page);
  await todoPage.addTodo('Test todo item 1');
  await todoPage.toggleTodo();
  await todoPage.addTodo('Test todo item 2');
  await todoPage.showAll();
  expect (await todoPage.getTodoCount()).toBe(2);
});
