import mongoose from "mongoose";

const EmployeeSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    salary: {
        type: Number,
        required: true,
        validate: {
            validator: function(value: Number){
                if (value === 0){
                    return false
                }
                return true
            },
            message: "Salary should not be 0"
        }
    }
    
}) 


export const employee = mongoose.model("employee", EmployeeSchema)