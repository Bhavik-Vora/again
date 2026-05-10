import express, { type Request, type Response } from "express";
import { firstAlgo } from "@mongodb-js/algorithms/firstAlgo.js";
import { secondAlgo } from "@mongodb-js/algorithms/secondAlgo.js";
import { isPrimeThird } from "@mongodb-js/algorithms/thirdAlgo.js";

const methods = {
  trial: firstAlgo,
  optimized: secondAlgo,
  sieve: isPrimeThird,
};

const userRouter = express.Router();

userRouter.post("/prime", (req: Request, res: Response) => {
  try {
    const { start, end, method } = req.body ?? {};

    if (start === undefined || end === undefined || method === undefined) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields",
      });
    }

    if (
      typeof start !== "number" ||
      typeof end !== "number" ||
      !Number.isInteger(start) ||
      !Number.isInteger(end)
    ) {
      return res.status(400).json({
        success: false,
        message: "start and end must be integer numbers",
      });
    }

    if (typeof method !== "string") {
      return res.status(400).json({
        success: false,
        message: "method is required",
      });
    }

    const methodFn = methods[method as keyof typeof methods];

    if (!methodFn) {
      return res.status(400).json({
        success: false,
        message: "method must be trial, optimized or sieve",
      });
    }

    if (start < 0 || end < 0) {
      return res.status(400).json({
        success: false,
        message: "start and end must be non-negative integers",
      });
    }

    let from = Math.min(start, end);
    let to = Math.max(start, end);

    from = Math.max(2, from);

    if (from > to) {
      return res.status(200).json({
        success: true,
        primes: [],
        primeCount: 0,
        elapsedTime: "0 ms",
      });
    }

    const startedAt = performance.now();

    const primes = methodFn(from, to);

    const elapsedTime = `${(performance.now() - startedAt).toFixed(2)} ms`;

    return res.status(200).json({
      success: true,
      primes,
      primeCount: primes.length,
      elapsedTime,
      method,
      start: from,
      end: to,
    });
  } catch (error) {
    console.log("Error", error);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
});

export default userRouter;
