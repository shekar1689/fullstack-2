class IExitProcessService {
  initiateExit(employeeId, reason) {
    throw new Error("initiateExit must be implemented");
  }
}

module.exports = IExitProcessService;
