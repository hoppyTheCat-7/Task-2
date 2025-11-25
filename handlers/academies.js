const { getAll, getById, create, update, remove } = require("../models/academy");
const { AcademyCreate, AcademyUpdate } = require("../models/academy/validate");
const validate = require("../helper/validation");

const getAllAcademies = async (req, res) => {
    try {
        const academies = await getAll();
        return res.status(200).send(academies);
    } catch (err) {
        console.log(err);
        return res.status(500).send("Internal Server Error!");
    }
};

const getSingleAcademy = async (req, res) => {
    try {
        const academy = await getById(req.params.id);

        if (!academy) return res.status(404).send("Academy not found!");

        return res.status(200).send(academy);
    } catch (err) {
        console.log(err);
        return res.status(500).send("Internal Server Error!");
    }
};

const createAcademy = async (req, res) => {
    try {
        await validate(req.body, AcademyCreate);

        const newAcademy = await create({
            ...req.body,
            createdBy: req.auth.id,
        });

        return res.status(201).send(newAcademy);
    } catch (err) {
        console.log(err);
        return res.status(500).send("Internal Server Error!");
    }
};

const updateAcademy = async (req, res) => {
    try {
        await validate(req.body, AcademyUpdate);

        const academy = await getById(req.params.id);

        if (!academy) return res.status(404).send("Academy not found");

        if (academy.createdBy.toString() !== req.auth.id.toString()) {
            return res.status(401).send("You are not authorized to edit this academy");
        }

        const updated = await update(req.params.id, req.body);
        return res.status(200).send(updated);
    } catch (err) {
        console.log(err);
        return res.status(500).send("Internal Server Error!");
    }
};

const removeAcademy = async (req, res) => {
    try {
        const academy = await getById(req.params.id);

        if (!academy) return res.status(404).send("Academy not found!");

        if (academy.createdBy.toString() !== req.auth.id.toString()) {
            return res.status(401).send("You are not authorized to delete this academy!");
        }

        const removed = await remove(req.params.id);
        return res.status(200).send(removed);
    } catch (err) {
        console.log(err);
        return res.status(500).send("Internal Server Error!");
    }
};

module.exports = {
    getAllAcademies,
    getSingleAcademy,
    createAcademy,
    updateAcademy,
    removeAcademy,
};