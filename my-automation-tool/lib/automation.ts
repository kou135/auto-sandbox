import { chromium } from 'playwright';

export interface AutomationParams {
  username?: string;
  password?: string;
  firstName: string;
  lastName: string;
  postalCode: string; // Mapped to Card ID
  itemName?: string; // Optional, default to 'Sauce Labs Bike Light'
}

export async function runAutomation(params: AutomationParams): Promise<{ success: boolean; message: string }> {
  let browser;
  try {
    const {
        username = 'standard_user',
        password = 'secret_sauce',
        firstName,
        lastName,
        postalCode,
        itemName = 'Sauce Labs Bike Light',
    } = params;

    browser = await chromium.launch({
      headless: false, // Visible for demo
      slowMo: 2000,   // Slow down operations for visibility
    });
    
    // Create a new context and page
    const context = await browser.newContext();
    const page = await context.newPage();

    // 1. Navigate to Sauce Demo
    await page.goto('https://www.saucedemo.com/');

    // 2. Login
    await page.fill('[data-test="username"]', username);
    await page.fill('[data-test="password"]', password);
    await page.click('[data-test="login-button"]');

    // Verify login success (check for inventory container)
    // Wait for the inventory list to appear
    await page.waitForSelector('.inventory_list', { timeout: 5000 });

    // 3. Add Item to Cart
    // Note: Sauce Demo IDs are often constructed from the item name.
    // "Sauce Labs Bike Light" -> "add-to-cart-sauce-labs-bike-light"
    // Use the data-test attribute for robustness
    const itemId = `add-to-cart-${itemName.toLowerCase().replace(/ /g, '-')}`;
    const addToCartSelector = `[data-test="${itemId}"]`;
    
    // Check if item exists before clicking
    if (await page.$(addToCartSelector) === null) {
        throw new Error(`Item "${itemName}" not found (selector: ${addToCartSelector})`);
    }

    await page.click(addToCartSelector);

    // 4. Go to Cart
    await page.click('.shopping_cart_link');

    // 5. Checkout
    await page.click('[data-test="checkout"]');

    // 6. Fill Checkout Information
    await page.fill('[data-test="firstName"]', firstName);
    await page.fill('[data-test="lastName"]', lastName);
    await page.fill('[data-test="postalCode"]', postalCode);

    // 7. Continue
    await page.click('[data-test="continue"]');

    // 8. Finish
    await page.click('[data-test="finish"]');

    // Verify completion
    await page.waitForSelector('.complete-header', { timeout: 5000 });
    const headerText = await page.textContent('.complete-header');
    
    if (headerText !== 'Thank you for your order!') {
        throw new Error('Order completion message not found.');
    }

    await browser.close();
    return { success: true, message: 'Automation completed successfully!' };

  } catch (error: any) {
    console.error('Automation error:', error);
    if (browser) {
      await browser.close();
    }
    return { success: false, message: error.message || 'Unknown error occurred' };
  }
}
