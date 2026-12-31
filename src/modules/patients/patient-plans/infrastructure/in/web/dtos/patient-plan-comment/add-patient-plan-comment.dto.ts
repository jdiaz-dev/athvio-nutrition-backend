import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { IsEnum, IsUUID, IsString, ValidateNested } from 'class-validator';
import { CommenterType } from 'src/shared/enums/project';
import { uuidVersion } from 'src/shared/infrastructure/dtos/uuid.constants';

@InputType()
export class CommenterInput {
  @Field()
  @IsUUID(uuidVersion)
  commenterId!: string;

  @Field(() => String)
  @IsEnum(CommenterType)
  type!: CommenterType;
}

@InputType()
export class AddPatientPlanCommentDto {
  @IsUUID(uuidVersion)
  @Field()
  patientPlanId: string;

  @IsUUID(uuidVersion)
  @Field()
  patientId: string;

  @Field()
  @IsString()
  message: string;

  @Field(() => CommenterInput)
  @ValidateNested()
  @Type(() => CommenterInput)
  commenter: CommenterInput;
}
