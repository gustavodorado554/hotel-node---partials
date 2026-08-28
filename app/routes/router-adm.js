const express = require("express");
const router = express.Router();
const { body, validationResult } = require("express-validator");

router.get("/", (req, res) => {
    res.render("pages/index-adm");
});

router.get("/adm-cliente", (req, res) => {
    res.render("pages/adm-cliente");
});

router.get("/adm-cliente-novo", (req, res) => {
    res.render("pages/adm-cliente-novo", {
        errors: {},
        data: {}
    });
});

// Rota POST com Validação
router.post("/adm-cliente-novo", [

    // Validação do nome
    body("nome")
        .trim()
        .notEmpty()
        .withMessage("O nome é obrigatório.")
        .isLength({ min: 3 })
        .withMessage("O nome deve ter pelo menos 3 caracteres.")
        .matches(/^[A-Za-zÀ-ÿ\s]+$/)
        .withMessage("O nome deve conter apenas letras."),

    // Validação do e-mail
    body("email")
        .trim()
        .notEmpty()
        .withMessage("O e-mail é obrigatório.")
        .isEmail()
        .withMessage("Informe um e-mail válido."),

    // Validação do CEP
    body("cep")
        .trim()
        .notEmpty()
        .withMessage("O CEP é obrigatório.")
        .matches(/^\d{5}-?\d{3}$/)
        .withMessage("O CEP deve conter apenas números e ter 8 dígitos.")

], (req, res) => {

    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.render("pages/adm-cliente-novo", {
            errors: errors.mapped(),
            data: req.body
        });
    }

    // Se passou na validação, salve no banco de dados aqui...

    res.redirect("/adm/adm-cliente-list");
});

router.get("/adm-cliente-edit", (req, res) => {
    res.render("pages/adm-cliente-edit");
});

router.get("/adm-cliente-list", (req, res) => {
    res.render("pages/adm-cliente-list");
});

router.get("/adm-cliente-del", (req, res) => {
    res.render("pages/adm-cliente-del");
});

module.exports = router;