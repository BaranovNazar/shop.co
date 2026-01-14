import { Injectable } from "@nestjs/common";
import { AddReview } from "DTO/reviews.addReview.dto";
import { PrismaService } from "prisma/prisma.service";

@Injectable()
export class ReviewsService {
    constructor(private prisma : PrismaService) {}

    async addReview ({user_id,rating,review,reviewer_name} : AddReview) {
        try {
            return await this.prisma.website_reviews.create({
                data : {
                    user_id,
                    rating,
                    review,
                    reviewer_name
                }
            })
        } catch (error) {
            throw new Error(error)
        }
    }

    async getReviews() {
        try {
            return await this.prisma.website_reviews.findMany({})
        } catch (error) {
            throw new Error(error)
        }
    }
}