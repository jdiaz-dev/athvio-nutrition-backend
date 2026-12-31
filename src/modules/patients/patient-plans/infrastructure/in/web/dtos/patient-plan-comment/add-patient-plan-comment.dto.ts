import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { IsEnum, IsUUID, IsString, ValidateNested } from 'class-validator';
import { CommenterType } from 'src/shared/enums/project';

@InputType()
export class CommenterInput {
  @Field()
  @IsUUID(7)
  commenterId!: string;

  @Field(() => String)
  @IsEnum(CommenterType)
  type!: CommenterType;
}

@InputType()
export class AddPatientPlanCommentDto {
  @IsUUID(7)
  @Field()
  patientPlanId: string;

  @IsUUID(7)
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
