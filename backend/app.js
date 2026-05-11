import express from "express";
import estudiantesRoutes from "./src/routes/estudiantes.js";
import profesoresRoutes from "./src/routes/profesores.js";
import materiasRoutes from "./src/routes/materias.js";
import matriculasRoutes from "./src/routes/matriculas.js";
import especialidadesRoutes from "./src/routes/especialidades.js";
import registerEstudianteRoutes from "./src/routes/registerEstudiante.js";
import registerprofesorRoutes from "./src/routes/registerProfesores.js";
import loginEstudiantesRoutes from "./src/routes/loginEstudiante.js";
import loginProfesorRoutes from "./src/routes/loginProfesor.js";
import recoveryPasswordRoutes from "./src/routes/recoveryPassword.js";
import recoveryPasswordProfesRoutes from "./src/routes/recoveryPasswordProfes.js";
import logoutRoutes from "./src/routes/logout.js";
import cookieParser from "cookie-parser";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin:["http://localhost5173", "http://localhost5174"],
    credentials: true,
}),
);

app.use("/api/estudiantes", estudiantesRoutes);
app.use("/api/profesores", profesoresRoutes);
app.use("/api/materias", materiasRoutes);
app.use("/api/matriculas", matriculasRoutes);
app.use("/api/especialidades", especialidadesRoutes);
app.use("/api/registerEstudiante", registerEstudianteRoutes);
app.use("/api/registerProfesores", registerprofesorRoutes);
app.use("/api/loginEstudiantes", loginEstudiantesRoutes);
app.use("/api/loginProfesores", loginProfesorRoutes);
app.use("/api/recoveryPassword", recoveryPasswordRoutes);
app.use("/api/recoveryPasswordProfes", recoveryPasswordProfesRoutes);
app.use("/api/logout", logoutRoutes);

export default app;








