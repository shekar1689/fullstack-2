import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";

export type PartDocument = Part & Document;

@Schema()
export class Part {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  model: string;

  @Prop({ required: true })
  price: number;

  @Prop({ required: true })
  quantity: number;

  @Prop()
  category: string;

  @Prop()
  description: string;
}

export const PartSchema = SchemaFactory.createForClass(Part);
