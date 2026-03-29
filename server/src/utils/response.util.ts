import { Response } from 'express';

interface ApiResponse {
  success: boolean;
  message: string;
  data?: any;
  errors?: any[];
}

// Originally I was returning errors like this but it was inconsistent:
// res.status(400).json({ error: message })
// Now using a standard wrapper for all responses

export const sendSuccess = (
  res: Response,
  statusCode: number = 200,
  message: string,
  data: any = null
): Response => {
  const response: ApiResponse = {
    success: true,
    message,
  };

  if (data !== null) {
    response.data = data;
  }

  return res.status(statusCode).json(response);
};

export const sendError = (
  res: Response,
  statusCode: number = 500,
  message: string,
  errors: any[] = []
): Response => {
  const response: ApiResponse = {
    success: false,
    message,
  };

  if (errors.length > 0) {
    response.errors = errors;
  }

  return res.status(statusCode).json(response);
};
