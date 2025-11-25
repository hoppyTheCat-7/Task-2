const mongoose = require("mongoose");

const academySchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    location: {
        type: String,
    },
    description: {
        type: String,
    },
    createdBy: {
        type: mongoose.SchemaTypes.ObjectId,
        ref: "Account",
        required: true,
        immutable: true,
    },
});

const AcademyModel = mongoose.model("Academy", academySchema, "academies");

const getAll = async () => {
    return await AcademyModel.find({});
};

const getById = async (_id) => {
    return await AcademyModel.findOne({ _id });
};

const create = async (data) => {
    const academy = new AcademyModel(data);
    return await academy.save();
};

const update = async (_id, data) => {
    return await AcademyModel.updateOne({ _id }, data);
};

const remove = async (_id) => {
    return await AcademyModel.deleteOne({ _id });
};

module.exports = {
    getAll,
    getById,
    create,
    update,
    remove,
};