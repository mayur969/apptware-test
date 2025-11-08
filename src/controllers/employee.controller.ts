import { Response, Request } from "express";
import { createEmployeeSchema, CreateEmployeeType, updateEmployeeSchema } from "../utils/global-types";
import { employee } from "../schema/employee";


export const getEmployees = async (req: Request, res: Response) => {
    const { body } = req.body
    const { name, email } = req.query

    try {
        const users = await employee.find({
            $or: [
                { name },
                { email }
            ]
        })

        return res.status(200).json({ message: "Users fetched successfully", data: users })

    } catch (error) {
        return res.status(500).json({ message: "failed to fetch users" })
    }
}

export const createEmployee = async (req: Request, res: Response) => {
    const { body } = req.body

    try {
        createEmployeeSchema.parse(body);

        const {
            name,
            email,
            salary,
            department
        }: CreateEmployeeType = body

        const newUser = await new employee({
            name,
            email,
            salary,
            department
        })


        return res.status(200).json({ message: "User Created successfully", data: newUser })


    } catch (error) {
        return res.status(500).json({ message: "failed to create user" })
    }
}


export const updateEmployee = async (req: Request, res: Response) => {
    const id = req.params;
    const {body} = req.body;

    try {
        updateEmployeeSchema.parse(body);   

        const updateEmployeeData = await employee.updateOne({
            _id: id
        }, {
            $set: body
        })

        return res.status(200).json({message: "Successfully updted "})

    } catch (error) {
        
    }
}

export const deleteEmployee = async (req: Request, res: Response) => {

    const id = req.params;

    try {
        await employee.deleteOne({id})

        return res.status(200).json({message: "Employee deleted successfully"})
    } catch (error) {
        return res.status(500).json({message: "Server failed to delete employee data"})
    }
}