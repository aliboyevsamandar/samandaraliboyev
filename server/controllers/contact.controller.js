const Contact = require("../models/contact.model");

exports.getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find();
    const host = req.protocol + "://" + req.get("host");

    const contactsWithFullImageUrl = contacts.map((contact) => {
      const obj = contact.toObject();
      obj.image = obj.image ? `${host}/uploads/${obj.image}` : null;
      return obj;
    });

    res.json(contactsWithFullImageUrl);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

exports.createContact = async (req, res) => {
  try {
    console.log("Body:", req.body);
    console.log("File:", req.file);
    const contactData = req.body;
    if (req.file) {
      contactData.image = req.file.filename;
    }
    const contact = new Contact(contactData);
    await contact.save();
    res.status(201).json(contact);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

exports.updateContact = async (req, res) => {
  try {
    const contactData = req.body;
    if (req.file) {
      contactData.image = req.file.filename;
    }
    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      contactData,
      {
        new: true,
      }
    );
    if (!contact) return res.status(404).json({ message: "Contact not found" });
    res.json(contact);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

exports.deleteContact = async (req, res) => {
  try {
    const contact = await Contact.findByIdAndDelete(req.params.id);
    if (!contact) return res.status(404).json({ message: "Contact not found" });
    res.json({ message: "Contact deleted" });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};
