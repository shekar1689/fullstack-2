class RecruitmentService {
  constructor(recruitmentRepo) {
    this.recruitmentRepo = recruitmentRepo;
  }

  createJobOpening(jobData) {
    // This service coordinates the flow, doesn't store directly
    this.recruitmentRepo.saveJobOpening(jobData);
    console.log("Job opening created:", jobData.title);
  }

  listJobOpenings() {
    return this.recruitmentRepo.getJobOpenings();
  }
}

module.exports = RecruitmentService;
