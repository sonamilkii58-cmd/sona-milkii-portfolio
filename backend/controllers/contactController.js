const Contact = require("../models/Contact");


// =========================
// CREATE CONTACT
// =========================

const createContact = async (req, res) => {

    try {

        const {
            name,
            email,
            message
        } = req.body;

        if (
            !name ||
            !email ||
            !message
        ) {

            return res.status(400).json({

                success: false,

                message:
                    "Please fill in all fields."

            });
        }

        const newContact =
            new Contact({

                name,
                email,
                message

            });

        await newContact.save();

        console.log(
            "New contact message:",
            name
        );

        res.status(201).json({

            success: true,

            message:
                "Your message was received successfully!"

        });

    } catch (error) {

        console.error(error);

        res.status(500).json({

            success: false,

            message:
                "Server error."

        });
    }
};


// =========================
// GET CONTACTS
// =========================

const getContacts = async (req, res) => {

    try {

        const contacts =
            await Contact.find()
                .sort({
                    createdAt: -1
                });

        res.json({

            success: true,

            contacts

        });

    } catch (error) {

        console.error(error);

        res.status(500).json({

            success: false,

            message:
                "Could not get messages."

        });
    }
};


// =========================
// UPDATE CONTACT
// =========================

const updateContact = async (req, res) => {

    try {

        const { id } = req.params;

        const {
            name,
            email,
            message
        } = req.body;

        if (
            !name ||
            !email ||
            !message
        ) {

            return res.status(400).json({

                success: false,

                message:
                    "All fields are required."

            });
        }

        const updatedContact =
            await Contact.findByIdAndUpdate(

                id,

                {
                    name,
                    email,
                    message
                },

                {
                    new: true
                }
            );

        if (!updatedContact) {

            return res.status(404).json({

                success: false,

                message:
                    "Message not found."

            });
        }

        res.json({

            success: true,

            message:
                "Message updated successfully!",

            contact: updatedContact

        });

    } catch (error) {

        console.error(error);

        res.status(500).json({

            success: false,

            message:
                "Could not update message."

        });
    }
};


// =========================
// DELETE CONTACT
// =========================

const deleteContact = async (req, res) => {

    try {

        const { id } = req.params;

        const deletedContact =
            await Contact.findByIdAndDelete(id);

        if (!deletedContact) {

            return res.status(404).json({

                success: false,

                message:
                    "Message not found."

            });
        }

        res.json({

            success: true,

            message:
                "Message deleted successfully!"

        });

    } catch (error) {

        console.error(error);

        res.status(500).json({

            success: false,

            message:
                "Could not delete message."

        });
    }
};


module.exports = {

    createContact,

    getContacts,

    updateContact,

    deleteContact

};