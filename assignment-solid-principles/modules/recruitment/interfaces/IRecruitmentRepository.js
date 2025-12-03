class IRecruitmentRepository {
  saveJobOpening(job) {
    throw new Error("saveJobOpening must be implemented");
  }

  getJobOpenings() {
    throw new Error("getJobOpenings must be implemented");
  }
}

module.exports = IRecruitmentRepository;
