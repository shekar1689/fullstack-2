class IBenefitService {
  addBenefit(employeeId, benefit) {
    throw new Error("addBenefit must be implemented");
  }

  getBenefits(employeeId) {
    throw new Error("getBenefits must be implemented");
  }
}

module.exports = IBenefitService;
