import type { NextFunction, Request, Response } from "express";
import type { z } from "zod";

export type ValidatedResponse<Schema extends z.ZodType> = Response<
  unknown,
  { validateData: z.output<Schema> }
>;

export const validateData = <Schema extends z.ZodType>(schema: Schema) => {
  return (req: Request, res: ValidatedResponse<Schema>, next: NextFunction) => {
    const result = schema.safeParse({
      body: req.body,
      params: req.params,
      query: req.query,
    });

    if (!result.success) {
      return res.status(400).json({
        status: "fail",
        errors: result.error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        })),
      });
    }

    res.locals.validateData = result.data;
    next();
  };
};