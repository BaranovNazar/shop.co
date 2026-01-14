import { IsNumber, IsString, isString } from "class-validator";

export class AddReview {
    @IsNumber()
    user_id : number

    @IsNumber()
    rating : number

    @IsString()
    review : string

    @IsString()
    reviewer_name : string
}