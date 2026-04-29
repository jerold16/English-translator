import mongoose from "mongoose";
import { assignmentModel } from "../Model/assignmentModel.mjs";
import { submissionModel } from "../Model/submissionModel.mjs";

// Admin: Create a new assignment
export const createAssignment = async (req, res) => {
    try {
        const { title, description, task, sentence, assignedUsers, dueDate } = req.body;
        const assignment = await assignmentModel.create({
            title,
            description,
            task,
            sentence,
            assignedUsers,
            dueDate,
            createdBy: req.authId // Use authId from middleware
        });
        return res.send({ success: true, message: "Assignment created successfully", data: assignment });
    } catch (err) {
        return res.send({ success: false, message: err.message });
    }
};

// Admin: List all assignments
export const getAdminAssignments = async (req, res) => {
    try {
        const assignments = await assignmentModel.find()
            .populate('assignedUsers', 'fullName email')
            .sort({ createdAt: -1 });
        return res.send({ success: true, message: "Assignments fetched", data: assignments });
    } catch (err) {
        return res.send({ success: false, message: err.message });
    }
};

// User: Get active assignments for the logged-in user
export const getUserAssignments = async (req, res) => {
    try {
        const userId = req.authId;
        // Find assignments where the user is in the assignedUsers list
        const assignments = await assignmentModel.find({
            assignedUsers: { $in: [new mongoose.Types.ObjectId(userId)] },
            status: 'active'
        }).sort({ createdAt: -1 });

        // Find user submissions for these assignments
        const submissions = await submissionModel.find({ userId });

        // Merge submission status into assignments
        const data = assignments.map(asm => {
            const sub = submissions.find(s => s.assignmentId.toString() === asm._id.toString());
            return {
                ...asm._doc,
                submissionStatus: sub ? sub.status : 'pending',
                marks: sub ? sub.marks : null,
                feedback: sub ? sub.feedback : ''
            };
        });

        return res.send({ success: true, message: "User assignments fetched", data: data });
    } catch (err) {
        return res.send({ success: false, message: err.message });
    }
};

// User: Submit audio for an assignment
export const submitAssignment = async (req, res) => {
    try {
        const { assignmentId, transcript } = req.body;
        const userId = req.authId;
        const audioUrl = req.body.audio;

        if (!audioUrl) {
            console.error("Submission failed: No audio URL provided in body");
            return res.send({ success: false, message: "Audio file is required" });
        }

        const submission = await submissionModel.findOneAndUpdate(
            {
                assignmentId: new mongoose.Types.ObjectId(assignmentId),
                userId: new mongoose.Types.ObjectId(userId)
            },
            { audioUrl, transcript, status: 'submitted', submittedAt: Date.now() },
            { upsert: true, new: true }
        );

        return res.send({ success: true, message: "Assignment submitted successfully", data: submission });
    } catch (err) {
        console.error("Submit Assignment Error:", err);
        return res.send({ success: false, message: err.message });
    }
};

// Admin: Get all submissions for a specific assignment
export const getAssignmentSubmissions = async (req, res) => {
    try {
        const { assignmentId } = req.params;
        
        // Fetch assignment details
        const assignment = await assignmentModel.findById(assignmentId);
        if (!assignment) return res.send({ success: false, message: "Assignment not found" });

        // Fetch submissions
        const submissions = await submissionModel.find({ assignmentId })
            .populate('userId', 'fullName email')
            .sort({ submittedAt: -1 });

        return res.send({ 
            success: true, 
            message: "Submissions and assignment fetched", 
            data: { assignment, submissions } 
        });
    } catch (err) {
        return res.send({ success: false, message: err.message });
    }
};

// Admin: Grade a submission
export const gradeSubmission = async (req, res) => {
    try {
        const { submissionId } = req.params;
        console.log(submissionId);

        const { marks, feedback } = req.body;
        const submission = await submissionModel.findByIdAndUpdate(
            submissionId,
            { marks, feedback, status: 'graded' },
            { new: true }
        );
        return res.send({ success: true, message: "Submission graded successfully", data: submission });
    } catch (err) {
        return res.send({ success: false, message: err.message });
    }
};

// Admin: Update assignment
export const updateAssignment = async (req, res) => {
    try {
        const { id } = req.params;
        const updateData = req.body;
        const assignment = await assignmentModel.findByIdAndUpdate(id, updateData, { new: true });
        return res.send({ success: true, message: "Assignment updated successfully", data: assignment });
    } catch (err) {
        return res.send({ success: false, message: err.message });
    }
};

// Admin: Delete assignment
export const deleteAssignment = async (req, res) => {
    try {
        const { id } = req.params;
        await assignmentModel.findByIdAndDelete(id);
        // Also delete related submissions
        await submissionModel.deleteMany({ assignmentId: id });
        return res.send({ success: true, message: "Assignment deleted successfully" });
    } catch (err) {
        return res.send({ success: false, message: err.message });
    }
};
