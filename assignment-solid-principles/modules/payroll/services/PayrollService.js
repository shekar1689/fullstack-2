const IPayrollService = require("../interfaces/IPayrollService");

class PayrollService extends IPayrollService {
  constructor(employeeRepo, benefitService) {
    super();
    this.employeeRepo = employeeRepo;
    this.benefitService = benefitService;
    this.salaryStore = {}; // employeeId -> baseSalary
  }

  addSalary(employeeId, baseSalary) {
    this.salaryStore[employeeId] = baseSalary;
    console.log(`Salary set for employee ${employeeId}: ${baseSalary}`);
  }

  generatePayslip(employeeId) {
    const employee = this.employeeRepo.getEmployeeById(employeeId);
    if (!employee) {
      return "Employee not found.";
    }

    const baseSalary = this.salaryStore[employeeId] || 0;
    const benefits = this.benefitService.getBenefits(employeeId);
    const bonus = 1000; // Flat bonus for simplicity
    const tax = baseSalary * 0.1;

    const netSalary = baseSalary + bonus - tax;

    return `
      Payslip for ${employee.name}
      Role: ${employee.role}
      Base Salary: ${baseSalary}
      Bonus: ${bonus}
      Tax Deducted: ${tax}
      Benefits: ${benefits.join(", ") || "None"}
      Net Salary: ${netSalary}
    `;
  }
}

module.exports = PayrollService;
