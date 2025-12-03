const IRoleService = require("../interfaces/IRoleService");

class RoleService extends IRoleService {
  constructor(employeeRepo) {
    super();
    this.employeeRepo = employeeRepo;
  }

  assignRole(employeeId, newRole) {
    const emp = this.employeeRepo.getEmployeeById(employeeId);
    if (emp) {
      emp.role = newRole;
      console.log(`Role assigned to ${emp.name}: ${newRole}`);
    }
  }

  promote(employeeId, newRole) {
    const emp = this.employeeRepo.getEmployeeById(employeeId);
    if (emp) {
      emp.role = newRole;
      console.log(`Employee ${emp.name} promoted to ${newRole}`);
    }
  }
}

module.exports = RoleService;
