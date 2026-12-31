import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { FoodNutrition, FoodParsedResponse } from 'src/modules/health/foods/helpers/food.types';
import { ErrorFoodsProvider } from 'src/shared/enums/infrastructure-errors.enum';
import { HttpHandlerService } from 'src/shared/infrastructure/networking/http-handler.service';

@Injectable()
export class FoodsProviderService {
  private readonly baseUrl: string;
  private readonly appId: string;
  private readonly key: string;

  constructor(
    private http: HttpHandlerService,
    private configService: ConfigService,
  ) {
    this.baseUrl = this.configService.getOrThrow('foodProvider.foodApi.edamamFoodParserUrl');
    this.appId = this.configService.getOrThrow('foodProvider.foodApi.edamamFoodAppId');
    this.key = this.configService.getOrThrow('foodProvider.foodApi.edamamFoodKey');
  }

  async getFoodsAndUri(ingredientsText = '', session?: string): Promise<[FoodParsedResponse, string]> {
    const parserDomain = '/api/food-database/v2/parser';
    const url = `${this.baseUrl}${parserDomain}?app_id=${this.appId}&app_key=${this.key}&ingr=${ingredientsText}`;
    const nextUrl = `${this.baseUrl}${parserDomain}?session=${session}&app_id=${this.appId}&app_key=${this.key}&ingr=${ingredientsText}`;

    const res = await this.http.get<FoodParsedResponse>(session ? nextUrl : url, ErrorFoodsProvider.GET_FOOD);
    return [res, session ? nextUrl : url];
  }
  async getFoods(ingredientsText = '', session?: string): Promise<FoodParsedResponse> {
    const parserDomain = '/api/food-database/v2/parser';
    const url = `${this.baseUrl}${parserDomain}?app_id=${this.appId}&app_key=${this.key}&ingr=${ingredientsText}`;
    const nextUrl = `${this.baseUrl}${parserDomain}?session=${session}&app_id=${this.appId}&app_key=${this.key}&ingr=${ingredientsText}`;

    const res = await this.http.get<FoodParsedResponse>(session ? nextUrl : url, ErrorFoodsProvider.GET_FOOD);
    return res;
  }
  async getFoodNutrients(body: { ingredients: { quantity: 100; measureURI: string; foodId: string }[] }): Promise<FoodNutrition> {
    const parserDomain = '/api/food-database/v2/nutrients';
    const url = `${this.baseUrl}${parserDomain}?app_id=${this.appId}&app_key=${this.key}`;

    const res = await this.http.post<FoodNutrition>(url, body, {}, ErrorFoodsProvider.GET_FOOD);
    return res;
  }
  async autoCompleteText(foodText: string): Promise<string[]> {
    const autoCompleteDomain = '/auto-complete';
    const url = `${this.baseUrl}${autoCompleteDomain}?app_id=${this.appId}&app_key=${this.key}&q=${foodText}`;
    const res = await this.http.get<string[]>(url, ErrorFoodsProvider.FOOD_AUTOCOMPLETE);
    return res;
  }
}
