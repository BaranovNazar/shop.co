import { Injectable } from '@nestjs/common';
import { AddGoodReview } from 'DTO/good.addGoodReview.dto';
import { FilterByParameters } from 'DTO/good.filterByParameters.dto';
import { GetPhotos } from 'DTO/good.getPhotos.dto';
import { Good_id } from 'DTO/good.good_id.dto';
import { PrismaService } from 'prisma/prisma.service';

@Injectable()
export class GoodsService {
  constructor(private prisma: PrismaService) {}

  async selectByName(goodName: string) {
    const good_name = goodName.trim();
    try {
      const request = await this.prisma.goods.findMany({
        where: {
          good_name: {
            contains: good_name,
            mode: 'insensitive',
          },
        },
      });

      const promises = request.map(async (good) => {
        const photo = await this.getPhotos({
          type: 'findFirst',
          good_id: good.good_id,
        });
        const rating = await this.calculateRating({ good_id: good.good_id });

        return {
          photo,
          rating,
          goodName: good.good_name,
          goodId: good.good_id,
          price: good.price,
        };
      });

      const goods = await Promise.all(promises);

      return goods;
    } catch (error) {
      throw new Error('There was an error in selectByName : ' + error);
    }
  }

  async filterByParameters({
    category,
    startPrice,
    endPrice,
    color,
    size,
    dressStyle,
    sex,
  }: FilterByParameters) {
    try {
      let filters: any = {};

      if (category) {
        filters.category = category;
      }

      if (sex) {
        filters.sex = sex;
      }

      if (color) {
        filters.color = color;
      }

      if (size) {
        filters.size = size;
      }

      if (dressStyle) {
        filters.dress_style = dressStyle;
      }

      if (startPrice || endPrice) {
        filters.price = {};
        if (startPrice) filters.price.gte = startPrice;
        if (endPrice) filters.price.lte = endPrice;
      }

      const request = await this.prisma.goods.findMany({
        where: filters,
        select: {
          good_name: true,
          price: true,
          good_id: true,
        },
      });

      const promises = request.map(async (good) => {
        const photo = await this.getPhotos({
          type: 'findFirst',
          good_id: good.good_id,
        });
        const rating = await this.calculateRating({ good_id: good.good_id });

        return {
          photo,
          rating,
          goodName: good.good_name,
          goodId: good.good_id,
          price: good.price,
        };
      });

      const goods = await Promise.all(promises);

      return goods;
    } catch (error) {
      throw new Error('There was an error in filterByParameters : ' + error);
    }
  }

  async getAvailableFilters() {
  try {
    const [
      categories,
      colors,
      sizes,
      dressStyles,
      sexValues,
      priceRange,
    ] = await Promise.all([
      // Для категорий - используем более безопасный подход
      this.prisma.goods.groupBy({
        by: ['category'],
        where: {
          category: {
            not: ""
          }
        }
      }),
      // Для цветов
      this.prisma.goods.groupBy({
        by: ['color'],
        where: {
          color: {
            not: ""
          }
        }
      }),
      // Для размеров
      this.prisma.goods.groupBy({
        by: ['size'],
        where: {
          size: {
            not: ""
          }
        }
      }),
      // Для стилей
      this.prisma.goods.groupBy({
        by: ['dress_style'],
        where: {
          dress_style: {
            not: ""
          }
        }
      }),
      // Для пола
      this.prisma.goods.groupBy({
        by: ['sex'],
        where: {
          sex: {
            not: ""
          }
        }
      }),
      // Для ценового диапазона
      this.prisma.goods.aggregate({
        _min: { price: true },
        _max: { price: true },
      }),
    ]);

    return {
      categories: categories.map(c => c.category).filter((c): c is string => c !== null),
      colors: colors.map(c => c.color).filter((c): c is string => c !== null),
      sizes: sizes.map(s => s.size).filter((s): s is string => s !== null),
      dressStyles: dressStyles.map(d => d.dress_style).filter((d): d is string => d !== null),
      sex: sexValues.map(s => s.sex).filter((s): s is string => s !== null),
      priceRange: {
        min: priceRange._min.price || 0,
        max: priceRange._max.price || 1000,
      },
    };
  } catch (error) {
    throw new Error('Error getting available filters: ' + error);
  }
}

  async getCategories() {
    try {
      const categories = await this.prisma.goods.findMany({
        distinct: ['category'],
        select: { category: true },
        where: { category: { not: "" } },
      });

      return categories.map(c => c.category).filter(Boolean);
    } catch (error) {
      throw new Error('Error getting categories: ' + error);
    }
  }

  async calculateRating({ good_id }: Good_id) {
    try {
      const goodRating = await this.prisma.goods_reviews.findMany({
        where: {
          good_id,
        },
        select: {
          rating: true,
        },
      });

      if (goodRating.length === 0) {
        return 0;
      }

      let finalRating = 0;
      let reviewsCount = 0;

      goodRating.forEach((rating) => {
        finalRating += rating.rating;
        reviewsCount++;
      });

      return finalRating / reviewsCount;
    } catch (error) {
      throw new Error('There was an error in calculateRating : ' + error);
    }
  }

  async getPhotos({ type, good_id }: GetPhotos) {
  try {
    console.log(`Getting photos for good_id: ${good_id}, type: ${type}`);
    
    if (type === 'findFirst') {
      const photo = await this.prisma.photos.findFirst({
        where: { good_id },
        select: { photo: true },
      });
      console.log('Found first photo:', photo);
      return photo?.photo || null;
    }
    
    if (type === 'findMany') {
      const photos = await this.prisma.photos.findMany({
        where: { good_id },
        select: { photo: true },
      });
      console.log('Found all photos:', photos);
      return photos.map(p => p.photo);
    }
    
    return null;
  } catch (error) {
    console.error('Error in getPhotos:', error);
    throw new Error('There was an error in getPhotos: ' + error);
  }
}

  async getGoodDescription({ good_id }: Good_id) {
    try {
      const description = await this.prisma.description.findUnique({
        where: {
          good_id,
        },
        select: {
          good_desc: true,
        },
      });

      console.log(description);

      return description;
    } catch (error) {
      throw new Error(error);
    }
  }

  async getGoodReviews({ good_id }: Good_id) {
    try {
      const reviews = await this.prisma.goods_reviews.findMany({
        where: {
          good_id,
        },
        select: {
          rating: true,
          review: true,
          posted_at: true,
          username: true,
        },
      });

      console.log(reviews);

      return reviews;
    } catch (error) {
      throw new Error(error);
    }
  }

  async getGoodInformation({ good_id }: Good_id) {
    try {
      const [photos, description, rating, reviews] = await Promise.all([
        this.getPhotos({ type: 'findMany', good_id }),
        this.getGoodDescription({ good_id }),
        this.calculateRating({ good_id }),
        this.getGoodReviews({ good_id }),
      ]);

      return {
        good_id,
        photos,
        description: description?.good_desc || null,
        rating,
        reviews,
      };
    } catch (error) {
      console.log(error);
      throw new Error('There was an error in getGoodInformation : ' + error);
    }
  }

  async getGoodDetails({ good_id }: Good_id) {
    try {
      const description = await this.prisma.details.findUnique({
        where: {
          good_id,
        },
        select: {
          materials: true,
          seasons: true,
        },
      });

      return description;
    } catch (error) {
      throw new Error(error);
    }
  }

  async addGoodReview({ user_id, username, rating, review, good_id } : AddGoodReview) {
    try {
      return await this.prisma.goods_reviews.create({
        data : {
          good_id,
          user_id,
          rating,
          username,
          review
        }
      })
    } catch (error) {
      throw new Error(error)
    }
  }
}
