const Project = require("../models/project.model");

exports.getProjects = async (req, res) => {
  try {
    const projects = await Project.find();
    res.json(projects);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

exports.createProject = async (req, res) => {
  try {
    const projectData = req.body;
    if (req.file) {
      projectData.image = req.file.filename;
    }
    const project = new Project(projectData);
    await project.save();
    res.status(201).json(project);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

exports.updateProject = async (req, res) => {
  try {
    const projectData = req.body;
    if (req.file) {
      projectData.image = req.file.filename;
    }
    const project = await Project.findByIdAndUpdate(
      req.params.id,
      projectData,
      {
        new: true,
      }
    );
    if (!project) return res.status(404).json({ message: "Project not found" });
    res.json(project);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

exports.deleteProject = async (req, res) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);
    if (!project) return res.status(404).json({ message: "Project not found" });
    res.json({ message: "Project deleted" });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};
