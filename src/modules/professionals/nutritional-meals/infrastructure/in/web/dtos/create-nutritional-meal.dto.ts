import { Field, InputType } from '@nestjs/graphql';
import { IsArray, IsUUID, IsOptional, IsString, ValidateNested } from 'class-validator';
import { IngredientDetailsInput } from 'src/shared/infrastructure/nestjs/dtos/ingredient-detail-input';
import { MacrosInput } from 'src/shared/infrastructure/nestjs/dtos/macros-input.dto';
import { UploadScalar } from 'src/shared/infrastructure/nestjs/graphql/upload.scalar';
import { uuidVersion } from 'src/shared/infrastructure/dtos/uuid.constants';

@InputType()
export class CreateNutritionalMealDto {
  @Field()
  @IsUUID(uuidVersion)
  professional: string;

  @Field()
  @IsString()
  name: string;

  @Field(() => [IngredientDetailsInput], { nullable: false })
  @IsArray()
  @ValidateNested()
  ingredientDetails: IngredientDetailsInput[];

  @Field({ nullable: true })
  @IsString()
  @IsOptional()
  cookingInstructions: string;

  @Field(() => MacrosInput)
  macros: MacrosInput;

  @Field(() => UploadScalar, { nullable: true })
  @IsOptional()
  image?: UploadScalar;
}
