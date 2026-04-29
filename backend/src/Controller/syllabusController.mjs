import { syllabusModel } from "../Model/syllabusModel.mjs";
import { paginateData } from "../Utils/util.mjs";

export const addSyllabus = async (req, res) => {
    try {
        const { sentence, difficulty } = req.body;
        if (!sentence) return res.status(400).json({ message: "Sentence is required.", success: false });

        const syllabus = new syllabusModel({ sentence, difficulty });
        await syllabus.save();

        res.status(201).json({ message: "Syllabus added successfully", success: true, data: syllabus });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Failed to add syllabus.", success: false });
    }
};

export const getSyllabuses = async (req, res) => {
    try {
        let { page, limit } = req.query;
        page = parseInt(page) || 1;
        limit = parseInt(limit) || 10; 
        let skip = (page - 1) * limit;

        const syllabuses = await syllabusModel.find().sort({ createdAt: -1 }).skip(skip).limit(limit);
        const totalCount = await syllabusModel.countDocuments();
        
        let responseData = paginateData(page, { length: totalCount }, syllabuses, limit);

        res.status(200).json({ data: responseData, success: true });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Failed to fetch syllabuses.", success: false });
    }
};

export const updateSyllabus = async (req, res) => {
    try {
        const id = req.params.id;
        const { sentence, difficulty } = req.body;

        const updated = await syllabusModel.findByIdAndUpdate(
            id,
            { sentence, difficulty },
            { new: true }
        );

        if (!updated) return res.status(404).json({ message: "Syllabus not found", success: false });
        res.status(200).json({ message: "Syllabus updated successfully", success: true, data: updated });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Failed to update syllabus.", success: false });
    }
};

export const deleteSyllabus = async (req, res) => {
    try {
        const id = req.params.id;
        const deleted = await syllabusModel.findByIdAndDelete(id);
        
        if (!deleted) return res.status(404).json({ message: "Syllabus not found", success: false });
        res.status(200).json({ message: "Syllabus deleted successfully", success: true });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Failed to delete syllabus.", success: false });
    }
};
