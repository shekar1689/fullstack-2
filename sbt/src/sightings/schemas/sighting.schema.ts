import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class Sighting extends Document {
  @Prop({ required: true })
  species: string;

  @Prop({ required: true })
  location: string;

  @Prop({ default: Date.now })
  timestamp: Date;

  @Prop()
  imageUrl?: string;

  @Prop({ default: false })
  isVerified: boolean;

  @Prop({ maxlength: 500 })
  reporterNotes?: string;
}

export const SightingSchema = SchemaFactory.createForClass(Sighting);
