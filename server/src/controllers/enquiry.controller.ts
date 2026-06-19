import { Request, Response, NextFunction } from 'express';
import Enquiry from '../models/Enquiry.js';
import { enquiryCreateSchema } from '../validators/enquiry.schema.js';

export const createEnquiry = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const validationResult = enquiryCreateSchema.safeParse(
      req.body
    );

    if (!validationResult.success) {
      res.status(400).json({
        success: false,
        message:
          validationResult.error.issues[0]?.message ||
          'Validation error',
        errors: validationResult.error.format(),
      });
      return;
    }

    const {
      studentName,
      age,
      grade,
      parentName,
      email,
      phone,
      address,
    } = validationResult.data;

    const newEnquiry = new Enquiry({
      studentName,
      age,
      grade,
      parentName,
      email,
      phone,
      address,
    });

    await newEnquiry.save();

    res.status(201).json({
      success: true,
      message: 'Registration submitted successfully',
      enquiryId: newEnquiry._id,
    });
  } catch (error) {
    next(error);
  }
};