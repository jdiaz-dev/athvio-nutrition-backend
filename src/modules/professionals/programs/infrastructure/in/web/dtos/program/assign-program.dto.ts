import { Field, InputType } from '@nestjs/graphql';
import { IsDate, IsUUID, IsNumber } from 'class-validator';
import { uuidVersion } from 'src/shared/infrastructure/dtos/uuid.constants';

@InputType()
export class AssignProgramDto {
  @Field()
  @IsUUID(uuidVersion)
  professional: string;

  @Field()
  @IsUUID(uuidVersion)
  program: string;

  @Field(() => [String])
  @IsUUID(uuidVersion, { each: true })
  patients: string[];

  @Field()
  @IsDate()
  assignmentStartDate: Date;

  @Field()
  @IsNumber()
  startingDay: number;

  // notify: boolean
}
