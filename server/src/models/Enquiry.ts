import { Schema, model, Document } from 'mongoose';

export interface IEnquiry extends Document {
studentName: string;
age: number;
grade: string;
parentName: string;
email: string;
phone: string;
address: string;
createdAt: Date;
updatedAt: Date;
}

const enquirySchema = new Schema<IEnquiry>(
{
studentName: {
type: String,
required: [true, 'Student Name is required'],
trim: true,
},
age: {
  type: Number,
  required: [true, 'Age is required'],
  min: [8, 'Minimum age is 8'],
  max: [14, 'Maximum age is 14'],
},

grade: {
  type: String,
  required: [true, 'Grade is required'],
  trim: true,
},

parentName: {
  type: String,
  required: [true, "Parent's Name is required"],
  trim: true,
},

email: {
  type: String,
  required: [true, 'Email is required'],
  trim: true,
  lowercase: true,
},

phone: {
  type: String,
  required: [true, 'Phone number is required'],
  trim: true,
},

address: {
  type: String,
  required: [true, 'Address is required'],
  trim: true,
},

},
{
timestamps: true,
}
);

export const Enquiry = model<IEnquiry>('Enquiry', enquirySchema);

export default Enquiry;
