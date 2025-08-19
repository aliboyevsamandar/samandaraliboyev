const express = require("express");
const router = express.Router();
const contactController = require("../controllers/contact.controller");
const authMiddleware = require("../middleware/auth.middleware");
const upload = require("../middleware/upload.middleware");

router.get("/", contactController.getContacts);

router.post(
  "/",
  authMiddleware,
  upload.single("image"),
  contactController.createContact
);

router.put(
  "/:id",
  authMiddleware,
  upload.single("image"),
  contactController.updateContact
);
router.delete("/:id", authMiddleware, contactController.deleteContact);

module.exports = router;
