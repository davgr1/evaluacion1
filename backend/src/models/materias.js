import {Schema, model} from "mongoose";

const materiasSchema = new Schema(
    {
     subjectName:{type: String},
    teacher_id:{type: String},
    isAvailable:{type: Boolean},
    },
    {
        timestamps: true,
        strict: false,
    },
);

export default model("materias", materiasSchema);
