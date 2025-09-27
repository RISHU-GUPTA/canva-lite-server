import jwt  from "jsonwebtoken";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { User } from "../models/user.modal.js";
import dotenv from "dotenv";


dotenv.config({
    path:'./.env'
});
export const verifyJWT = asyncHandler(async (req, res, next) => {
   try {
     const token= req.header("Authorization").replace("Bearer ","") ||req.cookies?.accessToken;
     if(!token){
         throw new ApiError(401,"Unauthorized request");
     }
    const decodedToken=await jwt.verify(token,process.env.ACCESS_TOKEN_SECRET);
    const user= await User.findById(decodedToken._id).select("-password");
    if(!user){
        throw new ApiError(401,"Unauthorized request, invalid access token");
    }
    req.user=user;
     next();
   } catch (error) {
        throw new ApiError(401,"Unauthorized request, invalid access token");
   }

})