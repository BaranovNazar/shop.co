import { Post, Get, Body, Param, Controller } from '@nestjs/common';
import { ParseIntPipe } from '@nestjs/common';
import { sendResponseUtility } from 'utils/sendResponseUtility';

import { GoodsService } from 'services/goods.service';

import { FilterByParameters } from 'DTO/good.filterByParameters.dto';
import { AddGoodReview } from 'DTO/good.addGoodReview.dto';

@Controller('goods')
export class GoodsController {
  constructor(private GoodsService: GoodsService) {}

  @Post('search')
  async selectByName(@Body('good_name') good_name: string) {
    try {
      const good = await this.GoodsService.selectByName(good_name);
      return sendResponseUtility(good, null);
    } catch (error) {
      return sendResponseUtility(null, error);
    }
  }

  @Post('filter')
  async filterByParameters(@Body() filter: FilterByParameters) {
    const { category, startPrice, endPrice, color, size, dressStyle, sex } =
      filter;

    try {
      const goods = await this.GoodsService.filterByParameters({
        category,
        startPrice,
        endPrice,
        color,
        size,
        dressStyle,
        sex,
      });

      return sendResponseUtility(goods, null);
    } catch (error) {
      return sendResponseUtility(null, error);
    }
  }

  @Get('available-filters')
  async getAvailableFilters() {
    try {
      const filters = await this.GoodsService.getAvailableFilters();
      return sendResponseUtility(filters, null);
    } catch (error) {
      return sendResponseUtility(null, error);
    }
  }

  @Get('categories')
  async getCategories() {
    try {
      const categories = await this.GoodsService.getCategories();
      return sendResponseUtility(categories, null);
    } catch (error) {
      return sendResponseUtility(null, error);
    }
  }

  @Post('add-review')
  async addGoodReview(@Body() addReview: AddGoodReview) {
    const { user_id, username, rating, review, good_id } = addReview;

    try {
      const addGoodReview = await this.GoodsService.addGoodReview({
        user_id,
        username,
        rating,
        review,
        good_id,
      });

      return sendResponseUtility(addGoodReview, null);
    } catch (error) {
    
      return sendResponseUtility(null, error);
    }
  }

  @Get('good-information/:good_id')
  async getGoodInformation(@Param('good_id', ParseIntPipe) good_id: number) {
    try {
      const information = await this.GoodsService.getGoodInformation({
        good_id,
      });

      return sendResponseUtility(information, null);
    } catch (error) {
      return sendResponseUtility(null, error);
    }
  }

  @Get('good-details/:good_id')
  async getGoodDetails(@Param('good_id', ParseIntPipe) good_id: number) {
    console.log(good_id);
    try {
      const details = await this.GoodsService.getGoodDetails({ good_id });

      return sendResponseUtility(details, null);
    } catch (error) {
      return sendResponseUtility(null, error);
    }
  }
}
