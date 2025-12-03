class IDocumentService {
  generateRelievingLetter(employee) {
    throw new Error("generateRelievingLetter must be implemented");
  }

  generateExperienceCertificate(employee) {
    throw new Error("generateExperienceCertificate must be implemented");
  }
}

module.exports = IDocumentService;
