const IBenefitService = require("../interfaces/IBenefitService");

class BenefitService extends IBenefitService {
  constructor() {
    super();
    this.benefitsStore = {}; // Map employeeId to array of benefits
  }

  addBenefit(employeeId, benefit) {
    if (!this.benefitsStore[employeeId]) {
      this.benefitsStore[employeeId] = [];
    }
    this.benefitsStore[employeeId].push(benefit);
    console.log(`Benefit added for employee ${employeeId}: ${benefit}`);
  }

  getBenefits(employeeId) {
    return this.benefitsStore[employeeId] || [];
  }
}

module.exports = BenefitService;
