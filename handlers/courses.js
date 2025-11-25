const { getAll, getById, create, update, remove } = require("../models/courses");
const { CourseCreate, CourseUpdate } = require("../models/courses/validate");
const validate = require("../helper/validation");

const getAllCourses = async (req, res) => {
    try {
        const courses = await getAll();
        return res.status(200).send(courses);
    } catch (err) {
        console.log(err);
        return res.status(500).send("Internal Server Error");
    }
};

const getSingleCourse = async (req, res) => {
    try {
        const course = await getById(req.params.id);

        if (!course) return res.status(404).send("Course not found!");

        return res.status(200).send(course);
    } catch (err) {
        console.log(err);
        return res.status(500).send("Internal Server Error");
    }
};

const createCourse = async (req, res) => {
    try {
        await validate(req.body, CourseCreate);

        const courseData = {
            ...req.body,
            createdBy: req.auth.id
        };

        const newCourse = await create(courseData);
        return res.status(201).send(newCourse);
    } catch (err) {
        console.log(err);
        return res.status(500).send("Internal Server Error");
    }
};

const updateCourse = async (req, res) => {
    try {
        await validate(req.body, CourseUpdate);

        const course = await getById(req.params.id);

        if (!course) return res.status(404).send("Course not found!");

        if (course.createdBy.toString() !== req.auth.id.toString()) {
            return res.status(401).send("You are not authorized to edit this course!");
        }

        const updated = await update(req.params.id, req.body);
        return res.status(200).send(updated);
    } catch (err) {
        console.log(err);
        return res.status(500).send("Internal Server Error");
    }
};

const removeCourse = async (req, res) => {
    try {
        const course = await getById(req.params.id);

        if (!course) return res.status(404).send("Course not found!");

        if (course.createdBy.toString() !== req.auth.id.toString()) {
            return res.status(401).send("You are not authorized to delete this course!");
        }

        const removed = await remove(req.params.id);
        return res.status(200).send(removed);
    } catch (err) {
        console.log(err);
        return res.status(500).send("Internal Server Error");
    }
};

module.exports = {
    getAllCourses,
    getSingleCourse,
    createCourse,
    updateCourse,
    removeCourse,
};