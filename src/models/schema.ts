import mongoose from "mongoose";

export type method = "trial" | "optimized" | "sieve";

export interface requestType {
    start: number;
    end: number;
    method: method;
    elapsedTime: number;
    primeCount: number;
    primes: number[];
    createdAt: Date;
    updatedAt: Date;
}

export const schema = new mongoose.Schema<requestType>(
    {
        start: { type: Number, required: true },
        end: { type: Number, required: true },
        method: { type: String, required: true },
        elapsedTime: { type: Number, required: true },
        primeCount: { type: Number, required: true },
        primes: { type: [Number], required: true },
    },
    { timestamps: true }
);

export const requestModel = mongoose.model<requestType>("Request", schema);