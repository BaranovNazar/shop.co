import { IsNumber, IsString } from "class-validator";

export class AddGoodReview {
    @IsNumber()
    user_id : number

    @IsString()
    username : string

    @IsNumber()
    rating : number

    @IsString()
    review : string

    @IsNumber()
    good_id : number
}