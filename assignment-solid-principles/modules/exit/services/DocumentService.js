const IDocumentService = require("../interfaces/IDocumentService");

class DocumentService extends IDocumentService {
  generateRelievingLetter(employee) {
    return `Relieving Letter\nEmployee: ${employee.name}\nRole: ${employee.role}\nStatus: Relieved\n`;
  }

  generateExperienceCertificate(employee) {
    return `Experience Certificate\nThis is to certify that ${employee.name} served as a ${employee.role} from [Start Date] to [End Date].`;
  }
}

module.exports = DocumentService;
