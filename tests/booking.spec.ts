import { test, expect } from '@playwright/test';

// Helper function to format date as "DD MMM YYYY" (e.g., "24 Nov 2025")
function formatDate(date: Date): string {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const day = String(date.getDate()).padStart(2, '0');
  const month = months[date.getMonth()];
  const year = date.getFullYear();
  return `${day} ${month} ${year}`;
}

test('Hotel booking flow', async ({ page }) => {
  // Calculate dates
  const today = new Date();
  const checkInDate = new Date(today);
  checkInDate.setDate(checkInDate.getDate() + 2); // 2 days from today
  const checkOutDate = new Date(today);
  checkOutDate.setDate(checkOutDate.getDate() + 7); // 7 days from today

  const checkInFormatted = formatDate(checkInDate);
  const checkOutFormatted = formatDate(checkOutDate);

  await page.goto('https://demos.devexpress.com/rwa/dxhotels/');

  // Select location
  await page.locator('#MainContentPlaceHolder_SearchPanel_SearchPanelLayout_LocationComboBox_I').click();
  await page.getByRole('cell', { name: 'London', exact: true }).click();

  // Select check-in date
  await page.locator('#MainContentPlaceHolder_SearchPanel_SearchPanelLayout_CheckInDateEdit_I').fill(checkInFormatted);

  // Select check-out date
  await page.locator('#MainContentPlaceHolder_SearchPanel_SearchPanelLayout_CheckOutDateEdit_I').fill(checkOutFormatted);

  // Fill rooms
  await page.getByRole('textbox', { name: 'Rooms' }).fill('2');

  // Fill adults
  await page.getByRole('textbox', { name: 'Adults' }).fill('3');

  // Fill children
  await page.getByRole('textbox', { name: 'Children' }).fill('2');

  // Search
  await page.getByText('SEARCH SEARCH').click();
  await page.waitForSelector('.dxdvItem_Metropolis');

  // Find and book hotel with price > $200 and rating >= 3 stars
  let found = false;
  let pageIndex = 0;

  while (!found && pageIndex < 10) {
    // Get all hotels on current page
    const hotels = await page.locator('.dxdvItem_Metropolis').all();

    for (let i = 0; i < hotels.length; i++) {
      // Get price
      const priceText = await hotels[i].locator('.price').textContent();
      const price = parseFloat(priceText?.replace('$', '') || '0');

      // Get rating
      const ratingText = await hotels[i].locator('[id*="HotelOurRatingLabel"]').textContent();
      const rating = parseFloat(ratingText || '0');

      // Check if hotel meets criteria
      if (price > 200 && rating >= 3) {
        // Click Book It button for this hotel
        await hotels[i].locator('[id*="BookItButton"][id*="_CD"]').click();
        found = true;
        break;
      }
    }

    // If not found, go to next page
    if (!found) {
      const nextButton = page.locator('#MainContentPlaceHolder_HotelsDataView_PGB_PBN');
      const isDisabled = await nextButton.evaluate(el => el.classList.contains('dxp-disabledButton'));

      if (isDisabled) {
        break; // No more pages
      }

      await nextButton.click();
      await page.waitForSelector('.dxdvItem_Metropolis');
      pageIndex++;
    }
  }

  // Verify booking
  await expect(page.locator('h2.hotel-title')).toBeVisible();
});