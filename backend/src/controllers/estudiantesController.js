import estudianteModel from "../models/estudiantes.js";

const estudianteController = {};

estudianteController.getEstudiante = async (req, res) => {
    try {
        const estudiante = await  estudianteModel.find();
        return res.status(200).json(estudiante);
    } catch (error) {
        console.log("error" + error);
        return res.status(500).json({message: "internal server error"});
    }
};

estudianteController.updateEstudiante = async (req, res) => {
    try {
        let {
            name,
            lastName,
            email,
            password,
            birthdate,
            speciality_id,
            carnet,
            phone,
            isVerified,
            loginAttempts,
            timeOut,
        } = req.body

        name=name?.Trim();
        email=email?.Trim();

        if(birthdate > new Date() || birthdate < new Date ("2010-01-01")) {
            return res.status(400).json({message: "invalid date"});
        }

        if(!name || !email || !password) {
            return res.status(400).json({message: "fiels required"});
        }

        const estudianteUpdate = await estudianteModel.findByIdAndUpdate(
            req.params.id,
            {
               name,
                lastName,
                email,
                password,
                birthdate,
                speciality_id,
                carnet,
                phone,
                isVerified,
                loginAttempts,
                timeOut, 
            },
            {new: true},
        );

        if (!estudianteUpdate) {
            return res.status(404).json({message: "estudiante not found"});
        }

        return res.status(200).json({message: "estudiante update"});
    } catch (error) {
        console.log("error" + error);
        return res.status(500).json({message: "internal server error"});
    }
};

estudianteController.deleteEstudiante = async (req, res) => {
    try {
        const deleteEstudiante = estudianteModel.findByIdAndDelete (req.params.id);
        if(!deleteEstudiante) {
            return res.status(404).json({message: "estudiante not found"});
        }

        return res.status(500).json({message: "etudiante delete"});
    } catch (error) {
        console.log("error" + error);
        return res.status(500).json({message: "internal server error"});
    }
};

export default estudianteController;