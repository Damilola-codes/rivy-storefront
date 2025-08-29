import { Router } from "express";
import {
  applyLoan,
  getAllLoans,
  getLoanById,
  updateLoanStatus,
  approveLoan,
  rejectLoan
} from "../controller/loan.controller";

const router = Router();

// Loan application routes
router.post("/apply", applyLoan); // POST /api/loans/apply
router.get("/", getAllLoans);     // GET /api/loans/
router.get("/:id", getLoanById);  // GET /api/loans/:id
router.put("/status/:id", updateLoanStatus); // PUT /api/loans/:id/status

// Explicit approve/reject routes
router.post("/approve/:id", approveLoan); // POST /api/loans/:id/approve
router.post("/reject/:id", rejectLoan);   // POST /api/loans/:id/reject

export default router;
