import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IUser extends Document {
  _id: mongoose.Types.ObjectId;
  email: string;
  passwordHash: string;
  emailVerified: boolean;
  emailVerificationToken?: string;
  emailVerificationExpiry?: Date;
  passwordResetToken?: string;
  passwordResetExpiry?: Date;
  firstName: string;
  lastName: string;
  phone: string;
  dateOfBirth?: Date;
  gender?: 'male' | 'female' | 'other' | 'prefer_not_to_say';
  cnic?: string;
  city?: string;
  province?: string;
  country: string;
  address?: string;
  jobTitle?: string;
  yearsExperience?: number;
  skills: string[];
  linkedinUrl?: string;
  portfolioUrl?: string;
  expectedSalary?: number;
  profilePhoto?: string;
  bio?: string;
  isProfileComplete: boolean;
  accountStatus: 'active' | 'inactive' | 'banned';
  lastLoginAt?: Date;
  createdAt: Date;
  updatedAt: Date;
  fullName: string;
}

const UserSchema = new Schema<IUser>({
  email:                    { type: String, required: true, unique: true, lowercase: true, trim: true },
  passwordHash:             { type: String, required: true, select: false },
  emailVerified:            { type: Boolean, default: false },
  emailVerificationToken:   { type: String, select: false },
  emailVerificationExpiry:  { type: Date,   select: false },
  passwordResetToken:       { type: String, select: false },
  passwordResetExpiry:      { type: Date,   select: false },
  firstName:                { type: String, required: true, trim: true },
  lastName:                 { type: String, required: true, trim: true },
  phone:                    { type: String, required: true },
  dateOfBirth:              Date,
  gender:                   { type: String, enum: ['male','female','other','prefer_not_to_say'] },
  cnic:                     String,
  city:                     String,
  province:                 String,
  country:                  { type: String, default: 'Pakistan' },
  address:                  String,
  jobTitle:                 String,
  yearsExperience:          { type: Number, default: 0 },
  skills:                   [{ type: String }],
  linkedinUrl:              String,
  portfolioUrl:             String,
  expectedSalary:           Number,
  profilePhoto:             String,
  bio:                      String,
  isProfileComplete:        { type: Boolean, default: false },
  accountStatus:            { type: String, enum: ['active','inactive','banned'], default: 'active' },
  lastLoginAt:              Date,
}, { timestamps: true });

UserSchema.virtual('fullName').get(function () {
  return `${this.firstName} ${this.lastName}`;
});

UserSchema.index({ email: 1 });
UserSchema.index({ city: 1 });
UserSchema.index({ skills: 1 });
UserSchema.index({ createdAt: -1 });

const User: Model<IUser> = mongoose.models.User || mongoose.model<IUser>('User', UserSchema);
export default User;
