class SavedPage {
  constructor(page) {
    this.page = page;
  }

  get pulauTaoCard() {
    return this.page.locator('a[href="/destination/pulau-malau-satu"]');
  }

  get pulauTaoHeading() {
    return this.pulauTaoCard.getByRole('heading', {
      name: 'Pulau Tao (Malau Satu)',
      exact: true,
    });
  }
}

module.exports = { SavedPage };
