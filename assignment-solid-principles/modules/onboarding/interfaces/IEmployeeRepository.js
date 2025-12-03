class IEmployeeRepository {
  saveEmployee(employee) {
    throw new Error("saveEmployee must be implemented");
  }

  getEmployeeById(id) {
    throw new Error("getEmployeeById must be implemented");
  }

  listEmployees() {
    throw new Error("listEmployees must be implemented");
  }
}

module.exports = IEmployeeRepository;
