import { IsNumber } from "class-validator";
export class Good_id {
    @IsNumber()
    good_id : number
}