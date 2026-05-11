import {Schema, model} from "mongoose";

const estudianteSchema = new Schema(
    {
        name:{type: String},
        lastName:{type: String},
        email:{type: String},
        password:{type: String},
        birthdate:{type: Date},
        speciality_id:{type: String},
        carnet:{type: Number},
        phone:{type: Number},
        isVerified :{type: Boolean},
        loginAttempts:{type: String},
        timeOut:{type: String},
    },
    {
        timestamps: true,
        strict: false,
    },
);

export default model("estudiante", estudianteSchema);
