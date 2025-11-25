const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String
    },
    academy: {
        type: mongoose.SchemaTypes.ObjectId,
        ref: "Academy",
        required: true,
    },
    createdBy: {
        immutable: true,
        type: mongoose.SchemaTypes.ObjectId,
        ref: "Account",
        required: true,
    }
});

const CourseModel = mongoose.model("Course", courseSchema, "courses");

const getAll = async () => {
    return await CourseModel.find().populate({
        path: "academy",
        select: "-_id",
    }).populate({
        path: "createdBy",
        select: "username email",
    });
};

const getById = async (_id) => {
    return await CourseModel.findOne({ _id }).populate({
        path: "academy",
        select: "-_id",
    });
};

const create = async (data) => {
    const course = new CourseModel(data);
    return await course.save();
};

const update = async (_id, data) => {
    return await CourseModel.updateOne({ _id }, data);
};

const remove = async (_id) => {
    return await CourseModel.deleteOne({ _id });
};

module.exports = {
    getAll,
    getById,
    create,
    update,
    remove,
};