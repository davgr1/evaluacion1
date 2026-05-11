import matriculasModel from "../models/matriculas.js"

const matriculasController ={};

matriculasController.getMatricula = async (req, res) => {
    const especialidad = await matriculasModel.find();
    res.json(especialidad);
};

matriculasController.insertMatricula = async (req, res) => {
    const {
        student_id,
        amount,
        paymentDate,
        method,
        status,
        referenceNumber,
    } = req.body;

    const newMatricula = new matriculasModel({
        student_id,
        amount,
        paymentDate,
        method,
        status,
        referenceNumber 
    });

    await newMatricula.save();

    return res.status(200).json({message: "matricula saved"});
};

matriculasController.deleteMatricula = async (req, res) => {
    await matriculasModel.findOneAndDelete(req.params.id);
    return res.status(200).json({message: "matricula delete"});
};

matriculasController.updateMatricula = async (req, res) => {
    const {
       student_id,
        amount,
        paymentDate,
        method,
        status,
        referenceNumber,
    } = req.body;
     
    await matriculasModel.findByIdAndUpdate(
        req.params.id,
        {
            student_id,
        amount,
        paymentDate,
        method,
        status,
        referenceNumber,
        },
        {new: true},
    );

    return res.status(200).json({message: "matricula update"});
};

export default matriculasController;


