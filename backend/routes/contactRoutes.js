const express = require("express");

const router = express.Router();

const verifyToken =
    require("../middleware/authMiddleware");

const {

    createContact,

    getContacts,

    updateContact,

    deleteContact

} = require("../controllers/contactController");


// Public contact form

router.post(
    "/contact",
    createContact
);


// Protected admin routes

router.get(
    "/contacts",
    verifyToken,
    getContacts
);

router.put(
    "/contacts/:id",
    verifyToken,
    updateContact
);

router.delete(
    "/contacts/:id",
    verifyToken,
    deleteContact
);


module.exports = router;