import { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { User } from '../models/userModel';
import { CustomError } from '../utils/errorHandler';

export const authMiddleware = async (req: Request, res: Response, next: NextFunction) => {
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
        return next(new CustomError('Authentication token is missing', 401));
    }

    try {
        const decoded: any = jwt.verify(token, process.env.JWT_SECRET as string);
        const user = await User.findById(decoded.id).select('-password');

        if (!user) {
            return next(new CustomError('User not found', 404));
        }

        req.user = user;
        next();
    } catch (error) {
        return next(new CustomError('Invalid token', 401));
    }
};