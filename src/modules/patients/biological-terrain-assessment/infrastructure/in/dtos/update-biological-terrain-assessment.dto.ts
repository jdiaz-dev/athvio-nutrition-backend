import { Field, InputType } from '@nestjs/graphql';
import { IsUUID, IsString, ValidateNested, IsNumber, IsOptional, Min, Max } from 'class-validator';
import { Type } from 'class-transformer';
import { uuidVersion } from 'src/shared/infrastructure/dtos/uuid.constants';

@InputType()
export class GenearalObservation {
  @Field(() => String)
  @IsUUID(uuidVersion)
  generalObservation!: string;

  @Field(() => String, { nullable: true })
  value!: string;
}
@InputType()
class FunctionalScreeningInput {
  @Field()
  @IsUUID(uuidVersion)
  functionalScreening: string;

  @Field()
  @IsNumber()
  @Min(0)
  @Max(2)
  score: number;

  @Field(() => String, { nullable: true })
  @IsOptional()
  note?: string;
}

@InputType()
export class UpdateBiologicalTerrainAssessmentDto {
  @Field()
  @IsUUID(uuidVersion)
  biologicalTerrainAssessment: string;

  @Field()
  @IsUUID(uuidVersion)
  professional: string;

  @Field()
  @IsString()
  patient: string;

  @Field(() => [GenearalObservation])
  @ValidateNested()
  @Type(() => GenearalObservation)
  generalObservations: GenearalObservation[];

  @Field(() => [FunctionalScreeningInput])
  @ValidateNested()
  @Type(() => FunctionalScreeningInput)
  functionalScreeningScores: FunctionalScreeningInput[];

  @Field()
  @IsNumber()
  totalScore: number;
}
