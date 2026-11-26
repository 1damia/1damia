const assert = require('node:assert/strict');
const { Given, When, Then } = require('@cucumber/cucumber');
const { ExplorePage } = require('../pages/explore.page');
const { NavigationPage } = require('../pages/navigation.page');
const { SavedPage } = require('../pages/saved.page');

Given('user is on Beranda', async function () {
  this.navigationPage = new NavigationPage(this.page);
  await this.navigationPage.openBeranda(this.baseUrl);
  assert.equal(new URL(this.page.url()).pathname, '/');
});

When('user clicks on Jelajah page', async function () {
  await this.navigationPage.openJelajah();
  await this.page.waitForURL('**/explore');
});

Then('user search Pulau Tao', async function () {
  this.explorePage = new ExplorePage(this.page);
  await this.explorePage.searchForPulauTao();
  await this.explorePage.pulauTaoCard.getByRole('heading', {
    name: 'Pulau Tao (Malau Satu)',
    exact: true,
  }).waitFor({ state: 'visible' });
});

Then("user click Heart icon on Pulau Tao place's card", async function () {
  await this.explorePage.savePulauTao();
});

Then('heart icon change from white to red color', async function () {
  const isPressed = await this.explorePage.pulauTaoCard
    .getByRole('button', { name: 'Remove from saved' })
    .getAttribute('aria-pressed');
  const isRed = await this.explorePage.pulauTaoHeartIcon.evaluate(
    (icon) => icon.classList.contains('fill-rose-500'),
  );

  assert.equal(isPressed, 'true', 'the heart should indicate that it is saved');
  assert.equal(isRed, true, 'the saved heart should have its red fill');
});

Then('user click on Tersimpan page', async function () {
  await this.navigationPage.openTersimpan();
  await this.page.waitForURL('**/saved');
});

Then("Pulau Tao place's card already saved on Tersimpan page", async function () {
  this.savedPage = new SavedPage(this.page);
  await this.savedPage.pulauTaoHeading.waitFor({ state: 'visible' });
  assert.equal(await this.savedPage.pulauTaoCard.count(), 1);
});
