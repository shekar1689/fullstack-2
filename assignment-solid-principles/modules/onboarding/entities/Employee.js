class Employee {
  constructor(id, name, role, department, managerId) {
    this.id = id;
    this.name = name;
    this.role = role;
    this.department = department;
    this.managerId = managerId;
    this.resourcesAssigned = [];
    this.trainingScheduled = false;
  }
}

module.exports = Employee;
