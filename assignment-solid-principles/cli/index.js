const Employee = require("../modules/onboarding/entities/Employee");
const EmployeeRepository = require("../modules/onboarding/repositories/EmployeeRepository");
const RoleService = require("../modules/role-performance/services/RoleService");
const PerformanceService = require("../modules/role-performance/services/PerformanceService");

const empRepo = new EmployeeRepository();
const emp = new Employee(2, "Bob", "Backend Developer", "Engineering", 101);
empRepo.saveEmployee(emp);

const roleService = new RoleService(empRepo);
const perfService = new PerformanceService(empRepo);

roleService.assignRole(2, "Tech Lead");
roleService.promote(2, "Engineering Manager");

perfService.addFeedback(2, "Great problem-solving skills.");
perfService.appraise(2, 4.8);
console.log(perfService.getFeedback(2));

const BenefitService = require("../modules/payroll/services/BenefitService");
const PayrollService = require("../modules/payroll/services/PayrollService");

const benefitService = new BenefitService();
const payrollService = new PayrollService(empRepo, benefitService);

payrollService.addSalary(2, 60000);
benefitService.addBenefit(2, "Health Insurance");
benefitService.addBenefit(2, "Gym Membership");

const payslip = payrollService.generatePayslip(2);
console.log(payslip);

const DocumentService = require("../modules/exit/services/DocumentService");
const AssetRecoveryService = require("../modules/exit/services/AssetRecoveryService");
const ExitProcessService = require("../modules/exit/services/ExitProcessService");

const docService = new DocumentService();
const assetService = new AssetRecoveryService();
const exitService = new ExitProcessService(empRepo, docService, assetService);

const exitResult = exitService.initiateExit(
  2,
  "Resignation - Better opportunity"
);
console.log(exitResult.message);
console.log(exitResult.relievingLetter);
console.log(exitResult.experienceCert);
