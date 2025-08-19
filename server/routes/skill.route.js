const express = require("express");
const router = express.Router();
const skillController = require("../controllers/skill.controller");
const authMiddleware = require("../middleware/auth.middleware");
const upload = require("../middleware/upload.middleware");

router.get("/", skillController.getSkills);
router.post(
  "/",
  authMiddleware,
  upload.single("image"),
  skillController.createSkill
);
router.put(
  "/:id",
  authMiddleware,
  upload.single("image"),
  skillController.updateSkill
);
router.delete("/:id", authMiddleware, skillController.deleteSkill);

module.exports = router;
