import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type ShowdetailsDocument = Showdetails & Document;

@Schema()
export class Showdetails {
  @Prop({ required: true })
  cinemaLocation: string;

  @Prop({ required: true, type: Date })
  startTime: Date;

  @Prop({ required: true })
  availableSeats: number;
}

export const ShowdetailsSchema = SchemaFactory.createForClass(Showdetails);
