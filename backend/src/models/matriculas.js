import {Schema, model} from "mongoose";

const matrucilasSchema = new Schema(
    {
      student_id:{type: String},
        amount:{type: Number},
        paymentDate:{type: Date},
        method:{type: String},
        status:{type: Boolean},
        referenceNumber:{type: Number},
    },
    {
        timestamps: true,
        strict: false,
    },
);

export default model("matriculas", matrucilasSchema  );
