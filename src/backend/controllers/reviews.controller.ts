import {
  Get,
  Post,
  Controller,
  Body,
  Param,
  ParseIntPipe,
} from '@nestjs/common';
import { AddReview } from 'DTO/reviews.addReview.dto';
import { ReviewsService } from 'services/reviews.service';

import { sendResponseUtility } from 'utils/sendResponseUtility';

@Controller('reviews')
export class ReviewsController {
  constructor(private ReviewsService: ReviewsService) {}

  @Post('add-review')
  async addReview(@Body() addReview: AddReview) {
    const { user_id, review, rating, reviewer_name } = addReview;

    try {
      const addingReview = await this.ReviewsService.addReview({
        user_id,
        review,
        rating,
        reviewer_name,
      });

      return sendResponseUtility(addingReview, null);
    } catch (error) {
      return sendResponseUtility(null, error);
    }
  }

  @Get('get-reviews')
  async getReviews() {
    try {
      const reviews = await this.ReviewsService.getReviews();

      return sendResponseUtility(reviews, null);
    } catch (error) {
      return sendResponseUtility(null, error);
    }
  }
}
