import especialidadModel from "../models/especialidades.js"

const especialidadesController ={};

especialidadesController.getEspecialidad = async (req, res) => {
    const especialidad = await especialidadModel.find();
    res.json(especialidad);
};

especialidadesController.insertEspecialidad = async (req, res) => {
    const {
        specialtyName,
        isAvailable
    } = req.body;

    const newEspecialidad = new especialidadModel({specialtyName, isAvailable });

    await newEspecialidad.save();

    return res.status(200).json({message: "especialidad saved"});
};

especialidadesController.deleteEspecialidad = async (req, res) => {
    await especialidadModel.findOneAndDelete(req.params.id);
    return res.status(200).json({message: "especialidad delete"});
};

especialidadesController.updateEspecialedad = async (req, res) => {
    const {
        specialtyName,
        isAvailable
    } = req.body;
     
    await especialidadModel.findByIdAndUpdate(
        req.params.id,
        {
            specialtyName,
            isAvailable
        },
        {new: true},
    );

    return res.status(200).json({message: "especialidad update"});
};

export default especialidadesController;


