import {Schema, model} from "mongoose";

const profesoresSchema = new Schema(
    {
         name:{type: String},
        lastName:{type: String},
        email:{type: String},
        password:{type: String},
        birthdate:{type: Date},
        hireDate:{type: String},
        carnet:{type: Number},
        phone:{type: Number},
        isActive: {type: Boolean},
        isVerified :{type: Boolean},
        loginAttempts:{type: String},
        timeOut:{type: String},
    },
    {
        timestamps: true,
        strict: false,
    },
);

export default model("profesores", profesoresSchema  );
