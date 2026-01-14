import { Module } from "@nestjs/common";
import { ReviewsController } from "controllers/reviews.controller";
import { ReviewsService } from "services/reviews.service";
import { PrismaModule } from "prisma/prisma.module";

@Module({
    providers : [ReviewsService],
    imports : [PrismaModule],
    controllers : [ReviewsController],
})
export class ReviewsModule {}