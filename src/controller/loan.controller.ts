import { Request, Response } from "express";
import { LoanApplicationService } from "../services/LoanApplication";

const loanService = new LoanApplicationService();

// Apply for a loan
export const applyLoan = async (req: Request, res: Response) => {
  try {
    const { userId, amount, term } = req.body;
    const loan = await loanService.applyLoan({ userId, amount, term, status: "pending" });
    res.status(201).json(loan);
  } catch (error: any) {
    res.status(500).json({ error: error.message || "Error applying for loan" });
  }
};

// Get all loans
export const getAllLoans = async (req: Request, res: Response) => {
  try {
    const loans = await loanService.getAllLoanApplications();
    res.json(loans);
  } catch (error: any) {
    res.status(500).json({ error: error.message || "Error fetching loans" });
  }
};

// Get loan by ID
export const getLoanById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const loan = await loanService.getLoanApplicationById(Number(id));
    res.json(loan);
  } catch (error: any) {
    res.status(404).json({ error: error.message || "Loan not found" });
  }
};

// Update loan status (generic)
export const updateLoanStatus = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const loan = await loanService.updateLoanApplication(Number(id), { status });
    res.json(loan);
  } catch (error: any) {
    res.status(404).json({ error: error.message || "Loan not found" });
  }
};

// Approve loan
export const approveLoan = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const loan = await loanService.approveLoan(Number(id));
    if (!loan) {
      return res.status(404).json({ error: "Loan not found" });
    }

    loan.status = "approved";
    await loan.save();

    res.status(201);
    res.json({ message: "Loan approved successfully", loan });
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};

// Reject loan
export const rejectLoan = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const loan = await loanService.rejectLoan(Number(id));
    if (!loan) {
      return res.status(404).json({ error: "Loan not found" });
    }

    loan.status = "rejected";
    await loan.save();

    res.json({ message: "Loan rejected successfully", loan });
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};
