import { Field, InputType } from '@nestjs/graphql';
import { IsUUID, IsOptional, IsString, MaxLength } from 'class-validator';
import { uuidVersion } from 'src/shared/infrastructure/dtos/uuid.constants';

@InputType()
export class CreatePatientProgramDto {
  @Field()
  @IsUUID(uuidVersion)
  patient: string;

  @Field()
  @IsString()
  @MaxLength(150)
  name: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  description: string;
}
