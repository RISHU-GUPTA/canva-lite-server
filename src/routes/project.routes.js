import { Router } from 'express';
import { getProjectById, getAllProjects, updateProjectById,createProject } from '../controllers/project.controller.js';
import {verifyJWT} from "../middlewares/auth.middleware.js"

const router = Router();

router.use(verifyJWT); // Apply verifyJWT middleware to all routes in this file
router.route("/").post(createProject)
router.route("/projects").get(getAllProjects)
router.route("/:projectId").get(getProjectById).put(updateProjectById)



export default router