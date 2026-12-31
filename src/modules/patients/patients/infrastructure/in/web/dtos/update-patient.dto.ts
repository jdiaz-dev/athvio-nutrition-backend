import { Field, InputType } from '@nestjs/graphql';
import { IsNumber, IsDate, IsEnum, IsUUID, IsOptional, IsString } from 'class-validator';
import { AllowedGender } from 'src/shared/enums/project';
import { uuidVersion } from 'src/shared/infrastructure/dtos/uuid.constants';

//class destined for app
@InputType()
export class UpdatePatientWebDto {
  @Field()
  @IsUUID(uuidVersion)
  professional: string;

  @Field()
  @IsUUID(uuidVersion)
  patient: string;

  @Field({ nullable: true })
  @IsNumber()
  @IsOptional()
  height!: number;

  @Field({ nullable: true })
  @IsNumber()
  @IsOptional()
  weight?: number;

  @Field({ nullable: true })
  @IsNumber()
  @IsOptional()
  abdominalCircumference?: number;

  @Field()
  @IsDate()
  birthday!: Date;

  @Field(() => String, { nullable: true })
  @IsEnum(AllowedGender)
  @IsOptional()
  gender!: AllowedGender;

  @Field({ nullable: true })
  @IsString()
  @IsOptional()
  occupation?: string;
}
