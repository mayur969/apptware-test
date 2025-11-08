import z from "zod";

const createEmployeeSchema = z.object({
    name: z.string(),
    email: z.string(),
    salary: z.number().min(1, "salary should be greater than 0"),
    department: z.string()
})

export const updateEmployeeSchema = z.object({
    email: z.string().optional(),
    salary: z.number().min(1, "salary should be greater than 0")
})

type CreateEmployeeType = z.infer<typeof createEmployeeSchema>;
type UpdateEmployeeType = z.infer<typeof updateEmployeeSchema>;
export {
    createEmployeeSchema,
    CreateEmployeeType
}