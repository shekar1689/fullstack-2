class BaseService {
  constructor(repository) {
    this.repository = repository;
  }

  // Shared behavior
  log(message) {
    console.log(`[Service Log]: ${message}`);
  }
}

module.exports = BaseService;
