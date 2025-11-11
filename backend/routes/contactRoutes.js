import express from "express";
import Contact from "../model/Contact.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const contact = new Contact(req.body);
    await contact.save();
    res.status(201).json({ message: "Message saved successfully", contact });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

export default router;
