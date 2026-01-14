import { IsNumber } from 'class-validator';

export class AddGoodToCart {
  @IsNumber()
  good_id: number;

  @IsNumber()
  user_id: number;

  @IsNumber()
  quantity: number;

  @IsNumber()
  total_price: number;

  size:
    | 'XX-Small'
    | 'X-Small'
    | 'Small'
    | 'Medium'
    | 'Large'
    | 'X-Large'
    | 'XX-Large'
    | '3X-Large'
    | '4X-Large';

  color:
    | 'green'
    | 'red'
    | 'yellow'
    | 'orange'
    | 'blue'
    | 'darl-blue'
    | 'purple'
    | 'pink'
    | 'white'
    | 'black';
}
