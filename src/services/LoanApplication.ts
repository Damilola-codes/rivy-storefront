import {LoanApplication} from "../models/LoanApplication";

export class LoanApplicationService {
  async applyLoan(data: Partial<LoanApplication>) {
    return await LoanApplication.create(data);
  }
    async getLoanApplicationById(applicationId: number) {
    const application = await LoanApplication.findByPk(applicationId);
    if (!application) throw new Error("Loan Application not found");
    return application;
  }

  //approve or reject loan
  async approveLoan(applicationId: number) {
    const application = await LoanApplication.findByPk(applicationId);
    if (!application) throw new Error("Loan Application not found");
    application.status = "approved";
    await application.save();
    return application;
  }
    async rejectLoan(applicationId: number) {
    const application = await LoanApplication.findByPk(applicationId);
    if (!application) throw new Error("Loan Application not found");
    application.status = "rejected";
    await application.save();
    return application;
  }
    async updateLoanApplication(applicationId: number, updates: Partial<LoanApplication>) {
    const application = await LoanApplication.findByPk(applicationId);
    if (!application) throw new Error("Loan Application not found");
    return await application.update(updates);
  }
    async getAllLoanApplications() {
    return await LoanApplication.findAll();
    }

    async deleteLoanApplication(applicationId: number) {
        const deletedCount = await LoanApplication.destroy({ where: { id: applicationId } });
        if (deletedCount === 0) throw new Error("Loan Application not found");
        return true;
    }

}