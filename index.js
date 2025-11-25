const express = require("express");
const { expressjwt: jwt } = require("express-jwt");

const { getSection } = require("./pkg/config");
require("./pkg/db");

const { login, register, refreshToken } = require("./handlers/auth");
const {
    getAllAcademies,
    getSingleAcademy,
    createAcademy,
    updateAcademy,
    removeAcademy,
} = require("./handlers/academies");
const {
    getAllCourses,
    getSingleCourse,
    createCourse,
    updateCourse,
    removeCourse,
} = require("./handlers/courses");

const app = express();

app.use(express.json());

app.use(
    jwt({
        secret: getSection("development").jwt_secret,
        algorithms: ["HS256"],
    }).unless({
        path: ["/auth/login", "/auth/register", "/courses", "/courses/:id"],
    })
);

app.post("/auth/login", login);
app.post("/auth/register", register);
app.get("/auth/refresh-token", refreshToken);

app.get("/academies", getAllAcademies);
app.get("/academies/:id", getSingleAcademy);
app.post("/academies", createAcademy);
app.put("/academies/:id", updateAcademy);
app.delete("/academies/:id", removeAcademy);

app.get("/courses", getAllCourses);
app.get("/courses/:id", getSingleCourse);
app.post("/courses", createCourse);
app.put("/courses/:id", updateCourse);
app.delete("/courses/:id", removeCourse);

app.listen(getSection("development").port, () => {
    console.log(`Server started on port ${getSection("development").port}`);
});
