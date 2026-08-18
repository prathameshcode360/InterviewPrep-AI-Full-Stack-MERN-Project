import User from "../models/User.js";
import { generateToken } from "../utils/generateToken.js";
import {
  validateRegistration,
  validateLogin,
} from "../validations/auth.validation.js";
import { AppError } from "../middleware/error.middleware.js";

export const register = async (req, res, next) => {
  try {
    const {
      name,
      email,
      password,
      targetRole,
      experienceLevel,
      preparationGoal,
    } = req.body;

    const { isValid, errors } = validateRegistration(req.body);
    if (!isValid) {
      throw new AppError(JSON.stringify(errors), 400);
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      throw new AppError("User already exists", 400);
    }

    const user = await User.create({
      name,
      email,
      password,
      targetRole,
      experienceLevel: experienceLevel || "Fresher",
      preparationGoal: preparationGoal || "Crack technical interviews",
    });

    const token = generateToken(user._id);

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          targetRole: user.targetRole,
          experienceLevel: user.experienceLevel,
          preparationGoal: user.preparationGoal,
        },
        token,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const { isValid, errors } = validateLogin(req.body);
    if (!isValid) {
      throw new AppError(JSON.stringify(errors), 400);
    }

    const user = await User.findOne({ email });
    if (!user) {
      throw new AppError("Invalid credentials", 401);
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      throw new AppError("Invalid credentials", 401);
    }

    const token = generateToken(user._id);

    res.json({
      success: true,
      message: "Login successful",
      data: {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          targetRole: user.targetRole,
          experienceLevel: user.experienceLevel,
          preparationGoal: user.preparationGoal,
        },
        token,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).select("-password");
    res.json({
      success: true,
      data: { user },
    });
  } catch (error) {
    next(error);
  }
};

export const updateProfile = async (req, res, next) => {
  try {
    const { name, targetRole, experienceLevel, preparationGoal } = req.body;

    const user = await User.findById(req.user._id);
    if (!user) {
      throw new AppError("User not found", 404);
    }

    user.name = name || user.name;
    user.targetRole = targetRole || user.targetRole;
    user.experienceLevel = experienceLevel || user.experienceLevel;
    user.preparationGoal = preparationGoal || user.preparationGoal;

    await user.save();

    res.json({
      success: true,
      message: "Profile updated successfully",
      data: {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          targetRole: user.targetRole,
          experienceLevel: user.experienceLevel,
          preparationGoal: user.preparationGoal,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};
