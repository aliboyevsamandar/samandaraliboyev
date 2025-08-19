const express = require("express");
const router = express.Router();
const projectController = require("../controllers/project.controller");
const authMiddleware = require("../middleware/auth.middleware");
const upload = require("../middleware/upload.middleware");

router.get("/", projectController.getProjects);
router.post(
  "/",
  authMiddleware,
  upload.single("image"),
  projectController.createProject
);
router.put(
  "/:id",
  authMiddleware,
  upload.single("image"),
  projectController.updateProject
);
router.delete("/:id", authMiddleware, projectController.deleteProject);

module.exports = router;
