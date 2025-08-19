const Skill = require("../models/skill.model");

exports.getSkills = async (req, res) => {
  try {
    const skills = await Skill.find();
    res.json(skills);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

exports.createSkill = async (req, res) => {
  try {
    const skillData = req.body;

    if (req.file) {
      skillData.image = req.file.filename;
    }

    const skill = new Skill(skillData);
    await skill.save();
    res.status(201).json(skill);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

exports.updateSkill = async (req, res) => {
  try {
    const skillData = req.body;

    if (req.file) {
      skillData.image = req.file.filename;
    }

    const skill = await Skill.findByIdAndUpdate(req.params.id, skillData, {
      new: true,
    });

    if (!skill) return res.status(404).json({ message: "Skill not found" });

    res.json(skill);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

exports.deleteSkill = async (req, res) => {
  try {
    const skill = await Skill.findByIdAndDelete(req.params.id);

    if (!skill) return res.status(404).json({ message: "Skill not found" });

    res.json({ message: "Skill deleted" });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};
