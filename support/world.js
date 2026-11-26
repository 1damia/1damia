const { setWorldConstructor } = require('@cucumber/cucumber');

class SamosirWorld {
  constructor() {
    this.baseUrl = process.env.BASE_URL || 'https://samosirgo.web.id/';
  }
}

setWorldConstructor(SamosirWorld);
