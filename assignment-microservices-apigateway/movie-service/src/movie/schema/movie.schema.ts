import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { Showdetails, ShowdetailsSchema } from './showdetails.schema';

export type MovieDocument = Movie & Document;

@Schema({ timestamps: true })
export class Movie {
  @Prop({ required: true })
  title: string;

  @Prop({ required: true })
  description: string;

  @Prop({ required: true })
  duration: number; // in minutes

  @Prop({ type: [String] })
  genre: string[];

  @Prop({ required: true })
  language: string;

  @Prop({ type: [ShowdetailsSchema], default: [] })
  showdetails: Showdetails[];
}

export const MovieSchema = SchemaFactory.createForClass(Movie);
