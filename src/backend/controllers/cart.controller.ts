import { Controller, Post, Get, Body, Param, Delete } from '@nestjs/common';
import { DeleteGoodFromCart } from 'DTO/cart.deleteGoodFromCart.dto';
import { AddGoodToCart } from 'DTO/cart.addGoodToCart.dto';

import { ParseIntPipe } from '@nestjs/common';

import { CartService } from 'services/cart.service';

import { sendResponseUtility } from 'utils/sendResponseUtility';

@Controller('cart')
export class CartController {
  constructor(private CartService: CartService) {}

  @Post('add-good')
  async addGoodToCart(@Body() addGoodToCart: AddGoodToCart) {
    const { good_id, user_id, quantity, total_price, size, color } =
      addGoodToCart;

    try {
      const addingGoodToCart = await this.CartService.addGoodToCart({
        good_id,
        user_id,
        quantity,
        total_price,
        size,
        color,
      });

      console.log(addingGoodToCart)

      return sendResponseUtility(addingGoodToCart, null);
    } catch (error) {
      return sendResponseUtility(null + error);
    }
  }

  @Get(':id')
  async getGoodsFromCart(@Param('id',ParseIntPipe) id: number) {
    try {
      const gettingGoodsFromCart = await this.CartService.getGoodsFromCart(id);
      return sendResponseUtility(gettingGoodsFromCart, null);
    } catch (error) {
      return sendResponseUtility(null + error);
    }
  }

  @Delete('delete-good')
  async deleteGoodFromCart(@Body() deleteGoodFromCart: DeleteGoodFromCart) {
    const { user_id, good_id } = deleteGoodFromCart;

    try {
      const deletingGoodFromCart = await this.CartService.deleteGoodFromCart({
        user_id,
        good_id,
      });

      return sendResponseUtility(deletingGoodFromCart, null);
    } catch (error) {
      return sendResponseUtility(null + error);
    }
  }
}
