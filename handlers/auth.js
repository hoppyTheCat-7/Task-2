const bcryptjs = require("bcryptjs");
const jwt = require("jsonwebtoken");

const {
    AccountLogin,
    AccountRegister,
} = require("../models/accounts/validate");
const validate = require("../helper/validation")
const accounts = require("../models/accounts");
const config = require("../pkg/config");

const login = async (req, res) => {
    try {
        await validate(req.body, AccountLogin);
        const { email, password } = req.body;

        const account = await accounts.getByEmail(email);

        if (!account) {
            return res.status(400).send("Account not found!");
        }

        if (!bcryptjs.compareSync(password, account.password)) {
            return res.status(400).send("Invalid password!");
        }

        const payload = {
            username: account.username,
            email: account.email,
            id: account._id,
            exp: new Date().getTime() / 1000 + 7 * 24 * 60 * 60,
        };

        const token = jwt.sign(payload, config.getSection("development").jwt_secret);
        return res.status(200).send({ token });
    } catch (err) {
        console.error(err);
        return res.status(500).send("Internal Server Error!");
    }
};

const register = async (req, res) => {
    try {
        await validate(req.body, AccountRegister);

        const { username, email, password, confirmPassword } = req.body;

        if (password !== confirmPassword) return res.status(400).send("Passwords do not match!");

        const account = await accounts.getByEmail(email);

        if (account) return res.status(400).send("Account is already registered!");

        const accountData = {
            username,
            email,
            password: bcryptjs.hashSync(password),
        };

        const newAccount = await accounts.create(accountData);
        return res.status(201).send(newAccount);
    } catch (err) {
        console.error(err);
        return res.status(500).send("Internal Server Error!");
    }
};

const refreshToken = async (req, res) => {
    try {
        const payload = {
            ...req.auth,
            exp: new Date().getTime() / 1000 + 7 * 24 * 60 * 60,
        };
        const token = jwt.sign(payload, config.getSection("development").jwt_secret);
        return res.status(200).send({ token });
    } catch (err) {
        console.error(err);
        return res.status(500).send("Internal Server Error!");
    }
};

module.exports = {
    login,
    register,
    refreshToken,
};