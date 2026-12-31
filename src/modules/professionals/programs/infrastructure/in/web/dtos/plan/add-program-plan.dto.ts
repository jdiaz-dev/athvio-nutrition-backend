import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import {  IsUUID, ValidateNested } from 'class-validator';
import { PlanBodyInput } from 'src/shared/infrastructure/nestjs/dtos/plan-body.input';
import { uuidVersion } from 'src/shared/infrastructure/dtos/uuid.constants';

@InputType()
export class AddProgramPlanDto {
  @Field()
  @IsUUID(uuidVersion)
  professional: string;

  @Field()
  @IsUUID(uuidVersion)
  program: string;

  @Field()
  @ValidateNested()
  @Type(() => PlanBodyInput)
  planBody: PlanBodyInput;
}
