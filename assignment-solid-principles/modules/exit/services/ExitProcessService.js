const IExitProcessService = require("../interfaces/IExitProcessService");

class ExitProcessService extends IExitProcessService {
  constructor(employeeRepo, documentService, assetRecoveryService) {
    super();
    this.employeeRepo = employeeRepo;
    this.documentService = documentService;
    this.assetRecoveryService = assetRecoveryService;
  }

  initiateExit(employeeId, reason) {
    const employee = this.employeeRepo.getEmployeeById(employeeId);
    if (!employee) return "Employee not found.";

    console.log(`Initiating exit for ${employee.name} due to: ${reason}`);

    // Revoke access, recover assets
    this.assetRecoveryService.recoverAssets(employeeId);

    // Generate documents
    const relievingLetter =
      this.documentService.generateRelievingLetter(employee);
    const experienceCert =
      this.documentService.generateExperienceCertificate(employee);

    // Remove employee from active list
    this.employeeRepo.employees = this.employeeRepo.employees.filter(
      (e) => e.id !== employeeId
    );

    return {
      message: `Exit process completed for ${employee.name}`,
      relievingLetter,
      experienceCert,
    };
  }
}

module.exports = ExitProcessService;
