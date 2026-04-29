import express from 'express';
import { addSyllabus, getSyllabuses, updateSyllabus, deleteSyllabus } from '../Controller/syllabusController.mjs';

const syllabusRouter = express.Router();

syllabusRouter.post('/add', addSyllabus);
syllabusRouter.get('/get_all', getSyllabuses);
syllabusRouter.put('/update/:id', updateSyllabus);
syllabusRouter.delete('/delete/:id', deleteSyllabus);

export default syllabusRouter;
