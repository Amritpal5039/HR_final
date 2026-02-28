import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IRole extends Document {
  name: string; description: string; isSystem: boolean;
  permissions: Record<string, unknown>;
  createdAt: Date; updatedAt: Date;
}

const RoleSchema = new Schema<IRole>({
  name:        { type: String, required: true, unique: true },
  description: String,
  isSystem:    { type: Boolean, default: false },
  permissions: { type: Schema.Types.Mixed, default: {} },
}, { timestamps: true });

const Role: Model<IRole> = mongoose.models.Role || mongoose.model<IRole>('Role', RoleSchema);
export default Role;
