import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { User } from "../models/user.modal.js";
import { ApiResponse } from "../utils/ApiResponse.js";
const generateAccessToken = async (user) => {
  try {
    const accessToken = await user.generateAccessToken();
    return { accessToken };
  } catch {
    throw new ApiError(
      500,
      "Something went wrong while generating access and refresh token"
    );
  }
};

const registerUser = asyncHandler(async (req, res) => {
  const { username, password } = req.body;
  if ([username, password].some((el) => el?.trim() == "")) {
    throw new ApiError(400, "All fields are required");
  }

  const existedUser = await User.findOne({ username });
  console.log(existedUser);
  if (existedUser) {
    res.status(409).json(new ApiError(409, "User with username already exist"));
    return;
    // throw new ApiError(409, "User with email or username already exist");
  }

  const user = await User.create({
    username: username.toLowerCase(),
    password,
  });
  const createduser = await User.findById(user._id).select("-password");
  if (!createduser) {
    throw new ApiError(500, "Failed to create user");
  }
  return res
    .status(201)
    .json(new ApiResponse(200, createduser, "User created successfully"));
});

const loginUser = asyncHandler(async (req, res) => {
  const { password, username } = req.body;
  if (!username) {
    throw new ApiError(400, "username is required");
  }

  const user = await User.findOne({ username });
  if (!user) {
    throw new ApiError(401, "Invalid credentials");
  }
  const isPasswordCorrect = await user.isPasswordCorrect(password);
  if (!isPasswordCorrect) {
    throw new ApiError(401, "Invalid credentials");
  }
  const { accessToken } = await generateAccessToken(user);
  const loggedInUser = await User.findById(user._id).select("-password");

  const options = {
    httpOnly: true,
    secure: true,
  };
  return res
    .status(200)
    .cookie("accessToken", accessToken, options)
    .json(
      new ApiResponse(
        200,
        {
          user: loggedInUser,
          accessToken,
        },
        "User logged In Successfully"
      )
    );
});

const getCurrentUser = asyncHandler(async (req, res) => {
  return res
    .status(200)
    .json(new ApiResponse(200, req.user, "User found successfully"));
});

export { registerUser, loginUser, getCurrentUser };
