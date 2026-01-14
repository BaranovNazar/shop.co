import type { 
  User, 
  ApiResponse, 
  Good, 
  CartItem, 
  FilterParams,
  GoodDetails,
  GoodInformation,
  AddReviewData,
  WebsiteReview
} from '../types/types';

export class Methods {
  private baseUrl: string = 'http://localhost:3000';

  async login(email: string, password: string): Promise<ApiResponse<User>> {
    try {
      const response = await fetch(`${this.baseUrl}/users/login`, {
        method: "POST",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      return await response.json();
    } catch (error) {
      return { 
        success: false, 
        data: null,
        error: { message: 'Connection error' } 
      };
    }
  }

  async registration(email: string, name: string, password: string): Promise<ApiResponse<User>> {
    try {
      const response = await fetch(`${this.baseUrl}/users/register`, {
        method: "POST",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, name, password })
      });
      return await response.json();
    } catch (error) {
      return { 
        success: false, 
        data: null,
        error: { message: 'Connection error' } 
      };
    }
  }

  async addToCart(good_id: number, user_id: number, quantity: number, total_price: number): Promise<ApiResponse<CartItem>> {
    try {
      const response = await fetch(`${this.baseUrl}/cart/add-good`, {
        method: "POST",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ good_id, user_id, quantity, total_price })
      });
      return await response.json();
    } catch (error) {
      return { 
        success: false, 
        data: null,
        error: { message: 'Connection error' } 
      };
    }
  }

  async getCart(user_id: number): Promise<ApiResponse<CartItem[]>> {
    try {
      const response = await fetch(`${this.baseUrl}/cart/${user_id}`);
      return await response.json();
    } catch (error) {
      return { 
        success: false, 
        data: null,
        error: { message: 'Connection error' } 
      };
    }
  }

  async deleteFromCart(user_id: number, good_id: number): Promise<ApiResponse<any>> {
    try {
      const response = await fetch(`${this.baseUrl}/cart/delete-good`, {
        method: "DELETE",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user_id, good_id })
      });
      return await response.json();
    } catch (error) {
      return { 
        success: false, 
        data: null,
        error: { message: 'Connection error' } 
      };
    }
  }

  async searchGoods(query: string): Promise<ApiResponse<Good[]>> {
    try {
      const response = await fetch(`${this.baseUrl}/goods/search`, {
        method: "POST",
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ good_name: query })
      });
      return await response.json();
    } catch (error) {
      return { 
        success: false, 
        data: null,
        error: { message: 'Connection error' } 
      };
    }
  }

  async filterGoods(filters: FilterParams): Promise<ApiResponse<Good[]>> {
    try {
      const response = await fetch(`${this.baseUrl}/goods/filter`, {
        method: "POST",
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(filters)
      });
      return await response.json();
    } catch (error) {
      return { 
        success: false, 
        data: null,
        error: { message: 'Connection error' } 
      };
    }
  }

  async getGoodInformation(goodId: number): Promise<ApiResponse<GoodDetails>> {
    try {
      const response = await fetch(`${this.baseUrl}/goods/good-information/${goodId}`);
      return await response.json();
    } catch (error) {
      return { 
        success: false, 
        data: null,
        error: { message: 'Connection error' } 
      };
    }
  }

  async getGoodDetails(goodId: number): Promise<ApiResponse<GoodInformation>> {
    try {
      const response = await fetch(`${this.baseUrl}/goods/good-details/${goodId}`);
      return await response.json();
    } catch (error) {
      return { 
        success: false, 
        data: null,
        error: { message: 'Connection error' } 
      };
    }
  }

  // Reviews methods
  async addProductReview(reviewData: AddReviewData): Promise<ApiResponse<any>> {
    try {
      const response = await fetch(`${this.baseUrl}/goods/add-review`, {
        method: "POST",
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(reviewData)
      });
      return await response.json();
    } catch (error) {
      return { 
        success: false, 
        data: null,
        error: { message: 'Connection error' } 
      };
    }
  }

  async addWebsiteReview(reviewData: { user_id: number; rating: number; review: string; reviewer_name: string }): Promise<ApiResponse<any>> {
    try {
      const response = await fetch(`${this.baseUrl}/reviews/add-review`, {
        method: "POST",
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(reviewData)
      });
      return await response.json();
    } catch (error) {
      return { 
        success: false, 
        data: null,
        error: { message: 'Connection error' } 
      };
    }
  }

  async getAvailableFilters(): Promise<ApiResponse<{
    categories: string[];
    colors: string[];
    sizes: string[];
    dressStyles: string[];
    priceRange: { min: number; max: number };
  }>> {
    try {
      const response = await fetch(`${this.baseUrl}/goods/available-filters`);
      return await response.json();
    } catch (error) {
      return { 
        success: false, 
        data: null,
        error: { message: 'Connection error' } 
      };
    }
  }

  async getCategories(): Promise<ApiResponse<string[]>> {
    try {
      const response = await fetch(`${this.baseUrl}/goods/categories`);
      return await response.json();
    } catch (error) {
      return { 
        success: false, 
        data: null,
        error: { message: 'Connection error' } 
      };
    }
  }

  async getWebsiteReviews(): Promise<ApiResponse<WebsiteReview[]>> {
    try {
      const response = await fetch(`${this.baseUrl}/reviews/get-reviews`);
      return await response.json();
    } catch (error) {
      return { 
        success: false, 
        data: null,
        error: { message: 'Connection error' } 
      };
    }
  }

  async canUserReviewWebsite(user_id: number): Promise<ApiResponse<any>> {
    try {
      const response = await fetch(`${this.baseUrl}/reviews/add`);
      return await response.json();
    } catch (error) {
      return { 
        success: false, 
        data: null,
        error: { message: 'Connection error' } 
      };
    }
  }

  // В класс Methods добавьте:
async getNewArrivals(limit: number = 8): Promise<ApiResponse<Good[]>> {
  try {
    const response = await fetch(`${this.baseUrl}/goods/new-arrivals?limit=${limit}`);
    return await response.json();
  } catch (error) {
    return { 
      success: false, 
      data: null,
      error: { message: 'Connection error' } 
    };
  }
}

}

export const api = new Methods();