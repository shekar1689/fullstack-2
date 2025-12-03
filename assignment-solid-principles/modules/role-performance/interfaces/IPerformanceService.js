class IPerformanceService {
  addFeedback(employeeId, feedback) {
    throw new Error("addFeedback must be implemented");
  }

  getFeedback(employeeId) {
    throw new Error("getFeedback must be implemented");
  }

  appraise(employeeId, rating) {
    throw new Error("appraise must be implemented");
  }
}

module.exports = IPerformanceService;
