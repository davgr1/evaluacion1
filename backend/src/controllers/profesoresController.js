import profesorModel from "../models/profesores.js";

const profesoresController = {};

profesoresController.getProfesor = async (req, res) => {
    try {
        const profesor = await  profesorModel.find();
        return res.status(200).json(profesor);
    } catch (error) {
        console.log("error" + error);
        return res.status(500).json({message: "internal server error"});
    }
};

profesoresController.updateProfesor = async (req, res) => {
    try {
        let {
           name,
            lastName,
            email,
            password,
            phone,
            hireDate,
            isActive,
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

        const profesorUpdate = await profesorModel.findByIdAndUpdate(
            req.params.id,
            {
              name,
            lastName,
            email,
            password,
            phone,
            hireDate,
            isActive,
            isVerified,
            loginAttempts,
            timeOut,
            },
            {new: true},
        );

        if (!profesorUpdate) {
            return res.status(404).json({message: "Profesor not found"});
        }

        return res.status(200).json({message: "Profesor update"});
    } catch (error) {
        console.log("error" + error);
        return res.status(500).json({message: "internal server error"});
    }
};

profesoresController.deleteProdesor = async (req, res) => {
    try {
        const deleteProfesor = profesorModel.findByIdAndDelete (req.params.id);
        if(!deleteProfesor) {
            return res.status(404).json({message: "profesor not found"});
        }

        return res.status(500).json({message: "profesor delete"});
    } catch (error) {
        console.log("error" + error);
        return res.status(500).json({message: "internal server error"});
    }
};

export default profesoresController;