import { IsString, IsUUID } from 'class-validator';
import { InputType, Field } from '@nestjs/graphql';
import { UploadDto } from 'src/shared/adapters/nestjs/dtos/upload.dto';
import { uuidVersion } from 'src/shared/infrastructure/uuid.constants';

@InputType()
export class UploadImageToDefaultMealDto extends UploadDto {
  @Field()
  @IsUUID(uuidVersion)
  nutritionalMeal: string;

  @Field()
  @IsString()
  role: string;
}
