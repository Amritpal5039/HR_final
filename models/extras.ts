import mongoose, { Schema, Document, Model } from 'mongoose';

// ─── NOTIFICATION ───
export interface INotification extends Document {
  recipientId: mongoose.Types.ObjectId; recipientType: 'user'|'admin';
  type: string; title: string; message: string; link?: string;
  isRead: boolean; createdAt: Date;
}
const NotificationSchema = new Schema<INotification>({
  recipientId:   { type: Schema.Types.ObjectId, required: true },
  recipientType: { type: String, enum: ['user','admin'], required: true },
  type:    { type: String, required: true },
  title:   { type: String, required: true },
  message: { type: String, required: true },
  link:    String,
  isRead:  { type: Boolean, default: false },
}, { timestamps: true });
NotificationSchema.index({ recipientId: 1, isRead: 1, createdAt: -1 });
export const Notification: Model<INotification> = mongoose.models.Notification || mongoose.model<INotification>('Notification', NotificationSchema);

// ─── CONTACT ENQUIRY ───
export interface IContactEnquiry extends Document {
  firstName: string; lastName: string; email: string; phone: string;
  service: string; message: string;
  status: 'new'|'read'|'replied'|'closed';
  repliedBy?: mongoose.Types.ObjectId; replyNote?: string;
  submittedAt: Date;
}
const ContactEnquirySchema = new Schema<IContactEnquiry>({
  firstName: { type: String, required: true }, lastName:  { type: String, required: true },
  email:     { type: String, required: true }, phone:     { type: String, required: true },
  service:   { type: String, required: true }, message:   { type: String, required: true },
  status:    { type: String, enum: ['new','read','replied','closed'], default: 'new' },
  repliedBy: { type: Schema.Types.ObjectId, ref: 'AdminUser' }, replyNote: String,
  submittedAt: { type: Date, default: Date.now },
});
ContactEnquirySchema.index({ status: 1, submittedAt: -1 });
export const ContactEnquiry: Model<IContactEnquiry> = mongoose.models.ContactEnquiry || mongoose.model<IContactEnquiry>('ContactEnquiry', ContactEnquirySchema);

// ─── AUDIT LOG ───
export interface IAuditLog extends Document {
  adminId: mongoose.Types.ObjectId; adminName: string;
  action: string; entity: string; entityId?: mongoose.Types.ObjectId;
  before?: object; after?: object;
  ipAddress?: string; userAgent?: string; timestamp: Date;
}
const AuditLogSchema = new Schema<IAuditLog>({
  adminId:   { type: Schema.Types.ObjectId, ref: 'AdminUser', required: true },
  adminName: { type: String, required: true },
  action:    { type: String, required: true },
  entity:    { type: String, required: true },
  entityId:  Schema.Types.ObjectId,
  before:    Schema.Types.Mixed, after: Schema.Types.Mixed,
  ipAddress: String, userAgent: String,
  timestamp: { type: Date, default: Date.now },
});
AuditLogSchema.index({ adminId: 1, timestamp: -1 });
AuditLogSchema.index({ entity: 1, entityId: 1 });
AuditLogSchema.index({ timestamp: 1 }, { expireAfterSeconds: 31536000 }); // TTL 1 year
export const AuditLog: Model<IAuditLog> = mongoose.models.AuditLog || mongoose.model<IAuditLog>('AuditLog', AuditLogSchema);

// ─── REVIEW / TESTIMONIAL ───
export interface IReview extends Document {
  userId?: mongoose.Types.ObjectId; name: string;
  jobTitle: string; company: string; photo?: string;
  rating: number; reviewText: string; service?: string;
  isApproved: boolean; isFeatured: boolean;
  approvedBy?: mongoose.Types.ObjectId; createdAt: Date;
}
const ReviewSchema = new Schema<IReview>({
  userId:     { type: Schema.Types.ObjectId, ref: 'User' },
  name:       { type: String, required: true },
  jobTitle:   { type: String, required: true },
  company:    { type: String, required: true },
  photo:      String,
  rating:     { type: Number, min: 1, max: 5, required: true },
  reviewText: { type: String, required: true },
  service:    String,
  isApproved: { type: Boolean, default: false },
  isFeatured: { type: Boolean, default: false },
  approvedBy: { type: Schema.Types.ObjectId, ref: 'AdminUser' },
}, { timestamps: true });
ReviewSchema.index({ isApproved: 1, isFeatured: 1 });
export const Review: Model<IReview> = mongoose.models.Review || mongoose.model<IReview>('Review', ReviewSchema);

// ─── SAVED JOB ───
export interface ISavedJob extends Document {
  userId: mongoose.Types.ObjectId; jobId: mongoose.Types.ObjectId; savedAt: Date;
}
const SavedJobSchema = new Schema<ISavedJob>({
  userId:  { type: Schema.Types.ObjectId, ref: 'User', required: true },
  jobId:   { type: Schema.Types.ObjectId, ref: 'JobPost', required: true },
  savedAt: { type: Date, default: Date.now },
});
SavedJobSchema.index({ userId: 1, jobId: 1 }, { unique: true });
export const SavedJob: Model<ISavedJob> = mongoose.models.SavedJob || mongoose.model<ISavedJob>('SavedJob', SavedJobSchema);
