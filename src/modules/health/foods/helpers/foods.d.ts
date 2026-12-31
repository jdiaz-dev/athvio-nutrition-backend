import { InternalFood } from 'src/shared/infrastructure/database/schemas/internal-food.schema';
import { GetRecordsResponse } from 'src/shared/infrastructure/nestjs/dtos/get-records-response';
import { GetFoodsDto } from 'src/modules/health/foods/infrastructure/in/dtos/get-foods.dto';

export type GetFoods = Omit<GetFoodsDto, 'targetLanguage'>;

export type GetInternalFoodsResponse = GetRecordsResponse & {
  data: InternalFood[];
};
