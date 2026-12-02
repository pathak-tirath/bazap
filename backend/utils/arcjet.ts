import arcjet, { detectBot, shield, tokenBucket } from "@arcjet/node";
import { Environment } from "../enums/enum.ts";

const isProduction = process.env.NODE_ENV === Environment.PRODUCTION
export const aj = arcjet({
  key: process.env.ARCJET_KEY!,
  rules: [
    shield({ mode: isProduction ? "LIVE" : "DRY_RUN" }),
    detectBot({
      mode: isProduction ? "LIVE" : "DRY_RUN",
      allow: ["CATEGORY:SEARCH_ENGINE"],
    }),
    tokenBucket({
      mode: isProduction ? "LIVE" : "DRY_RUN",
      refillRate: 50,
      interval: 30,
      capacity: 100,
    }),
  ],
});
