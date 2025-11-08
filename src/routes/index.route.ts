import { Router } from "express";
import { createEmployee, deleteEmployee, getEmployees, updateEmployee } from "../controllers/employee.controller";

const router = Router();

router.get("/employees", getEmployees)
router.post("/employees", createEmployee)
router.put("/employees/:id", updateEmployee)
router.delete("/employees/:id", deleteEmployee)


export default router;