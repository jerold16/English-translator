import { Router } from "express";
import { 
    createAssignment, 
    getAdminAssignments, 
    getUserAssignments, 
    submitAssignment, 
    getAssignmentSubmissions, 
    gradeSubmission,
    updateAssignment,
    deleteAssignment
} from "../Controller/assignmentController.mjs";
import { checkCookieAuthToken } from "../Utils/authHandlers.mjs";
import { audioHandler, audioLinkHandler } from "../Utils/mediaHandler.mjs";

const assignmentRouter = Router();

// Admin Routes
assignmentRouter.post('/create', checkCookieAuthToken, createAssignment);
assignmentRouter.get('/admin/list', checkCookieAuthToken, getAdminAssignments);
assignmentRouter.get('/submissions/:assignmentId', checkCookieAuthToken, getAssignmentSubmissions);
assignmentRouter.patch('/grade/:submissionId', checkCookieAuthToken, gradeSubmission);
assignmentRouter.put('/update/:id', checkCookieAuthToken, updateAssignment);
assignmentRouter.delete('/delete/:id', checkCookieAuthToken, deleteAssignment);

// User/Student Routes
assignmentRouter.get('/user/list', checkCookieAuthToken, getUserAssignments);
assignmentRouter.post('/submit', checkCookieAuthToken, audioHandler, audioLinkHandler, submitAssignment);

export default assignmentRouter;
