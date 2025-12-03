class IRoleService {
  assignRole(employeeId, newRole) {
    throw new Error("assignRole must be implemented");
  }

  promote(employeeId, newRole) {
    throw new Error("promote must be implemented");
  }
}

module.exports = IRoleService;
