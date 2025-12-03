const IEmployeeRepository = require("../interfaces/IEmployeeRepository");

class EmployeeRepository extends IEmployeeRepository {
  constructor() {
    super();
    this.employees = [];
  }

  saveEmployee(employee) {
    this.employees.push(employee);
  }

  getEmployeeById(id) {
    return this.employees.find((emp) => emp.id === id);
  }

  listEmployees() {
    return this.employees;
  }
}

module.exports = EmployeeRepository;
