const IPerformanceService = require("../interfaces/IPerformanceService");

class PerformanceService extends IPerformanceService {
  constructor(employeeRepo) {
    super();
    this.employeeRepo = employeeRepo;
    this.feedbackStore = {}; // Map employeeId to feedback array
    this.appraisalStore = {}; // Map employeeId to appraisal rating
  }

  addFeedback(employeeId, feedback) {
    if (!this.feedbackStore[employeeId]) {
      this.feedbackStore[employeeId] = [];
    }
    this.feedbackStore[employeeId].push(feedback);
    console.log(`Feedback added for employee ${employeeId}`);
  }

  getFeedback(employeeId) {
    return this.feedbackStore[employeeId] || [];
  }

  appraise(employeeId, rating) {
    this.appraisalStore[employeeId] = rating;
    console.log(`Appraisal rating for employee ${employeeId}: ${rating}`);
  }
}

module.exports = PerformanceService;
