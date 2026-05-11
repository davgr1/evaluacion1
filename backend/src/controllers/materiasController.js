import materiasModel from "../models/materias.js"

const materiasController ={};

materiasController.getMateria = async (req, res) => {
    const materia = await materiasModel.find();
    res.json(materia);
};

materiasController.insertMateria = async (req, res) => {
    const {
        subjectName,
        teacher_id,
        isAvailable,
    } = req.body;

    const newMateria = new materiasModel({
        subjectName,
        teacher_id,
        isAvailable,
     });

    await newMateria.save();

    return res.status(200).json({message: "materia saved"});
};

materiasController.deleteMateria = async (req, res) => {
    await materiasModel.findOneAndDelete(req.params.id);
    return res.status(200).json({message: "materia delete"});
};

materiasController.updateMateria = async (req, res) => {
    const {
        subjectName,
        teacher_id,
        isAvailable,
    } = req.body;
     
    await materiasModel.findByIdAndUpdate(
        req.params.id,
        {
            subjectName,
        teacher_id,
        isAvailable,
        },
        {new: true},
    );

    return res.status(200).json({message: "materia update"});
};

export default materiasController;


