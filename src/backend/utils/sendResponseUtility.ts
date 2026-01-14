import { ApiResponse } from 'interfaces/interfaces';

export function sendResponseUtility<Type>(
  data: Type,
  error: { message: string } | null = null,
): ApiResponse<Type> {
  if (error) {
    return {
      success: false,
      data: null as Type | null,
      error: error,
    };
  }
  return {
    success: true,
    data,
    error: null,
  };
}
