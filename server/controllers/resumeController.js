const Resume = require("../models/Resume");

const parseResume = require("../utils/parseResume");

const extractSkills = require("../utils/extractSkills");

const extractEducation = require("../utils/extractEducation");

const extractExperience = require("../utils/extractExperience");

const generateFeedback = require("../utils/generateFeedback");

const calculateScore = require("../utils/calculateScore");

// Gemini AI Feedback
const generateAIFeedback = require("../utils/geminiFeedback");


// =========================================
// Upload Resume Controller
// =========================================

exports.uploadResume = async (req, res) => {

    try {

        const file = req.file;

        if (!file) {

            return res.status(400).json({
                message: "No file uploaded"
            });
        }

        // Extract Resume Text

        const text = await parseResume(file.path);

        // Extract Details

        const skills = extractSkills(text);

        const education = extractEducation(text);

        const experience = extractExperience(text);

        // Generate Rule-based Feedback

        const feedback = generateFeedback(
            skills,
            text
        );

        // Calculate Score

        const score = calculateScore(
            skills,
            feedback
        );

        // Generate AI Feedback using Gemini

        const aiFeedback =
            await generateAIFeedback(text);

        // Save in MongoDB

        const resume = await Resume.create({

            user: req.user.id,

            originalName: file.originalname,

            filePath: file.path,

            extractedText: text,

            skills,

            education,

            experience,

            feedback,

            aiFeedback,

            score

        });

        res.status(201).json(resume);

    }

    catch (error) {

        console.log(error);

        res.status(500).json({
            message: error.message
        });
    }

};


// =========================================
// Get Resume History
// =========================================

exports.getHistory = async (req, res) => {

    try {

        const history = await Resume.find({

            user: req.user.id

        }).sort({ createdAt: -1 });

        res.status(200).json(history);

    }

    catch (error) {

        console.log(error);

        res.status(500).json({
            message: error.message
        });
    }

};


// =========================================
// Get Single Resume
// =========================================

exports.getResumeById = async (req, res) => {

    try {

        const resume = await Resume.findById(
            req.params.id
        );

        if (!resume) {

            return res.status(404).json({
                message: "Resume not found"
            });
        }

        res.status(200).json(resume);

    }

    catch (error) {

        console.log(error);

        res.status(500).json({
            message: error.message
        });
    }

};


// =========================================
// Delete Resume
// =========================================

exports.deleteResume = async (req, res) => {

    try {

        const resume = await Resume.findById(
            req.params.id
        );

        if (!resume) {

            return res.status(404).json({
                message: "Resume not found"
            });
        }

        await Resume.findByIdAndDelete(
            req.params.id
        );

        res.status(200).json({
            message: "Resume deleted successfully"
        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({
            message: error.message
        });
    }

};