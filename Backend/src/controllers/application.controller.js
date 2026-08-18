import Application from "../models/Application.js";
import { AppError } from "../middleware/error.middleware.js";
import { STATUS_LIST } from "../constants/interviewStatus.js";

export const getApplications = async (req, res, next) => {
  try {
    const { status, search } = req.query;
    const filter = { user: req.user._id };

    if (status && STATUS_LIST.includes(status)) {
      filter.status = status;
    }

    if (search) {
      filter.$or = [
        { company: { $regex: search, $options: "i" } },
        { position: { $regex: search, $options: "i" } },
      ];
    }

    const applications = await Application.find(filter).sort({ createdAt: -1 });

    res.json({
      success: true,
      data: { applications },
    });
  } catch (error) {
    next(error);
  }
};

export const getApplicationById = async (req, res, next) => {
  try {
    const application = await Application.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!application) {
      throw new AppError("Application not found", 404);
    }

    res.json({
      success: true,
      data: { application },
    });
  } catch (error) {
    next(error);
  }
};

export const createApplication = async (req, res, next) => {
  try {
    const {
      company,
      position,
      jobUrl,
      status,
      appliedDate,
      interviewDate,
      notes,
    } = req.body;

    if (!company || !position) {
      throw new AppError("Company and position are required", 400);
    }

    const application = await Application.create({
      user: req.user._id,
      company,
      position,
      jobUrl,
      status: status || "Saved",
      appliedDate: appliedDate || new Date(),
      interviewDate,
      notes,
    });

    res.status(201).json({
      success: true,
      message: "Application created successfully",
      data: { application },
    });
  } catch (error) {
    next(error);
  }
};

export const updateApplication = async (req, res, next) => {
  try {
    const {
      company,
      position,
      jobUrl,
      status,
      appliedDate,
      interviewDate,
      notes,
    } = req.body;

    const application = await Application.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!application) {
      throw new AppError("Application not found", 404);
    }

    application.company = company || application.company;
    application.position = position || application.position;
    application.jobUrl = jobUrl || application.jobUrl;
    application.status = status || application.status;
    application.appliedDate = appliedDate || application.appliedDate;
    application.interviewDate = interviewDate || application.interviewDate;
    application.notes = notes || application.notes;

    await application.save();

    res.json({
      success: true,
      message: "Application updated successfully",
      data: { application },
    });
  } catch (error) {
    next(error);
  }
};

export const deleteApplication = async (req, res, next) => {
  try {
    const application = await Application.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!application) {
      throw new AppError("Application not found", 404);
    }

    await application.deleteOne();

    res.json({
      success: true,
      message: "Application deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};
