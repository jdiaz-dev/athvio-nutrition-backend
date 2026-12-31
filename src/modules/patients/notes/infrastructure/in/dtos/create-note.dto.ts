import { Field, InputType } from '@nestjs/graphql';
import { IsDateString, IsUUID, IsString } from 'class-validator';
import { uuidVersion } from 'src/shared/infrastructure/dtos/uuid.constants';

@InputType()
export class CreateNoteDto {
  @Field()
  @IsUUID(uuidVersion)
  professional: string;

  @Field()
  @IsUUID(uuidVersion)
  patient: string;

  @Field()
  @IsString()
  content: string;
  
  @Field()
  @IsDateString()
  date: string;
}
