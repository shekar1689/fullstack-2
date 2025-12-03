import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import * as bcrypt from 'bcrypt';

export type UserDocument = User & Document;

// Define allowed user roles
export enum UserRole {
  ADMIN = 'admin',
  STAFF = 'staff',
}

@Schema({ timestamps: true }) // Add createdAt and updatedAt
export class User {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true, unique: true })
  email: string;

  @Prop({ required: true })
  password: string; // Will be hashed before saving

  @Prop({ enum: UserRole, default: UserRole.STAFF })
  role: UserRole;
}

// Create the schema with hooks for password hashing
export const UserSchema = SchemaFactory.createForClass(User);

// Hash password before saving
UserSchema.pre<UserDocument>('save', async function (next) {
  if (!this.isModified('password')) {
    return next();
  }
  const salt = await bcrypt.genSalt(10); // Generate salt
  this.password = await bcrypt.hash(this.password, salt); // Hash password
  next();
});
