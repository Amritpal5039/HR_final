import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IAdminUser extends Document {
  _id: mongoose.Types.ObjectId;
  email: string;
  passwordHash: string;
  firstName: string;
  lastName: string;
  phone?: string;
  profilePhoto?: string;
  roleId: mongoose.Types.ObjectId;
  roleName: string;
  canPostJobs: boolean;
  canViewApplicants: boolean;
  canManageUsers: boolean;
  canEditSettings: boolean;
  canExportData: boolean;
  createdBy?: mongoose.Types.ObjectId;
  accountStatus: 'active' | 'inactive';
  lastLoginAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const AdminUserSchema = new Schema<IAdminUser>({
  email:           { type: String, required: true, unique: true, lowercase: true, trim: true },
  passwordHash:    { type: String, required: true, select: false },
  firstName:       { type: String, required: true },
  lastName:        { type: String, required: true },
  phone:           String,
  profilePhoto:    String,
  roleId:          { type: Schema.Types.ObjectId, ref: 'Role', required: true },
  roleName:        { type: String, required: true },
  canPostJobs:     { type: Boolean, default: true },
  canViewApplicants:{ type: Boolean, default: true },
  canManageUsers:  { type: Boolean, default: false },
  canEditSettings: { type: Boolean, default: false },
  canExportData:   { type: Boolean, default: false },
  createdBy:       { type: Schema.Types.ObjectId, ref: 'AdminUser' },
  accountStatus:   { type: String, enum: ['active','inactive'], default: 'active' },
  lastLoginAt:     Date,
}, { timestamps: true });

AdminUserSchema.index({ email: 1 });
const AdminUser: Model<IAdminUser> = mongoose.models.AdminUser || mongoose.model<IAdminUser>('AdminUser', AdminUserSchema);
export default AdminUser;
