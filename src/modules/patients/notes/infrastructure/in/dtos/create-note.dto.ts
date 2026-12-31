import { Field, InputType } from '@nestjs/graphql';
import { IsDateString, IsUUID, IsString } from 'class-validator';

@InputType()
export class CreateNoteDto {
  @Field()
  @IsUUID(7)
  professional: string;

  @Field()
  @IsUUID(7)
  patient: string;

  @Field()
  @IsString()
  content: string;
  
  @Field()
  @IsDateString()
  date: string;
}
