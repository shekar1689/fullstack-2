const IRecruitmentRepository = require("../interfaces/IRecruitmentRepository");

class RecruitmentRepository extends IRecruitmentRepository {
  constructor() {
    super();
    this.jobOpenings = [];
  }

  saveJobOpening(job) {
    this.jobOpenings.push(job);
  }

  getJobOpenings() {
    return this.jobOpenings;
  }
}

module.exports = RecruitmentRepository;
