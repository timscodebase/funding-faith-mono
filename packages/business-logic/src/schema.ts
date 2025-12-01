import { z } from "zod";

// --- ENUMS (Must match your DB Enums) ---
export const UserRoleSchema = z.enum(["super_admin", "donor", "volunteer", "org_admin"]);
export const ExpenseStatusSchema = z.enum(["draft", "submitted", "approved", "rejected", "funded", "paid_out"]);
export const ExpenseCategorySchema = z.enum(["gas_logistics", "vehicle_maint", "supplies", "storage", "other"]);

// --- EXPENSE SCHEMAS ---

// 1. Creating an Expense (Volunteer View)
export const CreateExpenseSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters (e.g. 'Gas for Pickup')"),
  description: z.string().optional(),
  // We handle money as integer cents ($10.00 = 1000) to avoid floating point math errors
  amountCents: z.number().int().positive("Amount must be greater than $0.00"),
  category: ExpenseCategorySchema,
  
  // Evidence Validation
  receiptImageUrl: z.string().url("Receipt image is required"),
  odometerStartImageUrl: z.string().url().optional(),
  odometerEndImageUrl: z.string().url().optional(),
});

// 2. Approving an Expense (Org Admin View)
export const ReviewExpenseSchema = z.object({
  expenseId: z.string().uuid(),
  action: z.enum(["APPROVE", "REJECT"]),
  rejectionReason: z.string().optional(),
}).refine((data) => {
  // Logic: If you reject, you MUST provide a reason
  if (data.action === "REJECT" && !data.rejectionReason) {
    return false;
  }
  return true;
}, {
  message: "Rejection reason is required when rejecting",
  path: ["rejectionReason"],
});

// --- USER SCHEMAS ---

export const CreateUserSchema = z.object({
  email: z.string().email(),
  fullName: z.string().min(2),
  role: UserRoleSchema.default("volunteer"),
});

// --- TYPE INFERENCE ---
// This is the "magic" part. We export TypeScript types derived from the Zod schemas.
// In your Frontend, you import these types instead of writing interfaces manually.
export type CreateExpenseInput = z.infer<typeof CreateExpenseSchema>;
export type ReviewExpenseInput = z.infer<typeof ReviewExpenseSchema>;
export type CreateUserInput = z.infer<typeof CreateUserSchema>;