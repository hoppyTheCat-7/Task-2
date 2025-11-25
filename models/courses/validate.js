const CourseCreate = {
    title: "required|string",
    description: "string",
    academy: "required|string"
};

const CourseUpdate = {
    title: "sometimes|string",
    description: "string",
    academy: "sometimes|string"
};

module.exports = {
    CourseCreate,
    CourseUpdate,
};