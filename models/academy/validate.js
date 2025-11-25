const AcademyCreate = {
    name: "required|string",
    location: "required|string",
    description: "string",
};

const AcademyUpdate = {
    name: "sometimes|string",
    location: "sometimes|string",
    description: "string",
};

module.exports = {
    AcademyCreate,
    AcademyUpdate,
};