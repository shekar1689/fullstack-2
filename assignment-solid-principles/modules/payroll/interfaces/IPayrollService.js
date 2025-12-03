class IPayrollService {
  addSalary(employeeId, baseSalary) {
    throw new Error("addSalary must be implemented");
  }

  generatePayslip(employeeId) {
    throw new Error("generatePayslip must be implemented");
  }
}

module.exports = IPayrollService;
