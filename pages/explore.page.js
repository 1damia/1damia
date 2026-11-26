class ExplorePage {
  constructor(page) {
    this.page = page;
  }

  get searchInput() {
    return this.page.getByRole('combobox', { name: 'Cari tempat wisata' });
  }

  get pulauTaoCard() {
    return this.page.locator('a[href="/destination/pulau-malau-satu"]');
  }

  get pulauTaoSaveButton() {
    return this.pulauTaoCard.getByRole('button', { name: 'Save destination' });
  }

  get pulauTaoHeartIcon() {
    return this.pulauTaoCard.locator('svg.lucide-heart');
  }

  async searchForPulauTao() {
    await this.searchInput.fill('Pulau Tao');
    await this.pulauTaoCard.waitFor({ state: 'visible' });
  }

  async savePulauTao() {
    await this.pulauTaoSaveButton.click();
  }
}

module.exports = { ExplorePage };
