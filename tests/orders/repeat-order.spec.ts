import { test, expect } from '../../fixtures/test';
import { restaurants } from '../../utils/test-data';

// Repeat order (PLAT-25). Automation task: PLAT-40.
test.describe('Repeat order', () => {
  test('repeat order fills the cart with the same items', async ({ loggedInPage, api, customer, ordersPage, cartPage }) => {
    const order = await api.placeCodOrder(customer, [{ name: restaurants.main.items.paneerTikka.name, qty: 2 }]);
    for (let i = 0; i < 4; i++) await api.advanceOrder(order.orderNo); // placed -> delivered
    await ordersPage.open();
    await ordersPage.repeat(order.orderNo);
    await expect(cartPage.heading).toBeVisible();
    await expect(cartPage.lines).toHaveCount(1);
    await expect(cartPage.itemTotal).toContainText('₹558');
    void loggedInPage;
  });
});
