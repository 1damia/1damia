class NavigationPage {
  constructor(page) {
    this.page = page;
  }

  get berandaLink() {
    return this.page.getByRole('link', { name: 'Beranda', exact: true });
  }

  get jelajahLink() {
    return this.page.getByRole('link', { name: 'Jelajah', exact: true });
  }

  get tersimpanLink() {
    return this.page.getByRole('link', { name: 'Tersimpan', exact: true });
  }

  async openBeranda(baseUrl) {
    await this.page.goto(baseUrl);
    await this.berandaLink.waitFor({ state: 'visible' });
  }

  async openJelajah() {
    await this.jelajahLink.click();
  }

  async openTersimpan() {
    await this.tersimpanLink.click();
  }
}

module.exports = { NavigationPage };
