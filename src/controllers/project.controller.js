import mongoose from "mongoose";
import { Project } from "../models/project.modal.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const getProjectById = asyncHandler(async (req, res) => {
  const { projectId } = req.params;
  if (!mongoose.Types.ObjectId.isValid(projectId)) {
    throw new ApiError(400, "Invalid projectId");
  }
  const project = await Project.findById(projectId);
  if (!project) {
    //|| project.user.toString() !== req.user._id.toString()
    throw new ApiError(404, "Project not found");
  }
  return res
    .status(200)
    .json(new ApiResponse(200, project, "Project fetched successfully"));
});

const getAllProjects = asyncHandler(async (req, res) => {
  console.log(req.user);
  const projects = await Project.find({ user: req.user._id })
    .select("-jsonData")
    .sort({ createdAt: -1 });
  return res
    .status(200)
    .json(new ApiResponse(200, projects, "Projects fetched successfully"));
});

const updateProjectById = asyncHandler(async (req, res) => {
  const { projectId } = req.params;
  if (!mongoose.Types.ObjectId.isValid(projectId)) {
    throw new ApiError(400, "Invalid projectId");
  }
  const project = await Project.findById(projectId);
  if (!project) {
    //|| project.user.toString() !== req.user._id.toString()
    throw new ApiError(404, "Project not found");
  }
  const { name, jsonData } = req.body;
  if (name) {
    project.name = name;
  }
  if (jsonData) {
    project.jsonData = jsonData;
  }
  await project.save();
  return res
    .status(200)
    .json(new ApiResponse(200, project, "Project updated successfully"));
});

const createProject = asyncHandler(async (req, res) => {
  const { name, jsonData } = req.body;
  if (!name) {
    throw new ApiError(400, "Project name is required");
  }
  const project = await Project.create({
    name,
    jsonData,
    user: req.user._id,
  });
  if (!project) {
    throw new ApiError(500, "Failed to create project");
  }
  return res
    .status(201)
    .json(new ApiResponse(201, project, "Project created successfully"));
});

export { getAllProjects, getProjectById, updateProjectById, createProject };
