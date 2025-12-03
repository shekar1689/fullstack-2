class OnboardingService {
  constructor(employeeRepo) {
    this.employeeRepo = employeeRepo;
  }

  onboardEmployee(employeeData) {
    this.employeeRepo.saveEmployee(employeeData);
    console.log(`Employee ${employeeData.name} onboarded successfully.`);
  }

  assignResources(employeeId, resources) {
    const emp = this.employeeRepo.getEmployeeById(employeeId);
    if (emp) {
      emp.resourcesAssigned.push(...resources);
      console.log(`Resources assigned to ${emp.name}: ${resources.join(", ")}`);
    }
  }

  scheduleTraining(employeeId) {
    const emp = this.employeeRepo.getEmployeeById(employeeId);
    if (emp) {
      emp.trainingScheduled = true;
      console.log(`Training scheduled for ${emp.name}`);
    }
  }
}

module.exports = OnboardingService;
