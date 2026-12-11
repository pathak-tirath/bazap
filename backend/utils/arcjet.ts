import arcjet, { detectBot, fixedWindow, shield, tokenBucket } from "@arcjet/node";
import { Environment } from "../enums/enum.ts";

const isProduction = process.env.NODE_ENV === Environment.PRODUCTION
export const aj = arcjet({
  key: process.env.ARCJET_KEY!,

  rules: [
    // fixedWindow({
    //   characteristics: ["userId"],
    //   mode: "LIVE",
    //   window: "60s",
    //   max: 100,
    // }),
    fixedWindow({
      characteristics: ["ip.src"],
     mode: isProduction ? "LIVE" : "DRY_RUN",
      window: "1h",
      max: 10000,
    }),
    shield({ mode: isProduction ? "LIVE" : "DRY_RUN" }),
    detectBot({
      mode: isProduction ? "LIVE" : "DRY_RUN",
      allow: ["CATEGORY:SEARCH_ENGINE"],
    }),
    tokenBucket({
      mode: isProduction ? "LIVE" : "DRY_RUN",
      refillRate: 100,
      interval: 6,
      capacity: 200,
    }),
  ],
});
