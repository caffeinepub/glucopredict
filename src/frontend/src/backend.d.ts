import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface SummaryStats {
    lowRiskCount: bigint;
    totalPredictions: bigint;
    mediumRiskCount: bigint;
    highRiskCount: bigint;
    averageProbability: number;
}
export type Time = bigint;
export interface Prediction {
    age: bigint;
    bmi: number;
    probability: number;
    diabetesPedigreeFunction: number;
    prediction: string;
    skinThickness: number;
    bloodPressure: number;
    pregnancies: bigint;
    glucose: number;
    insulin: number;
    timestamp: Time;
    riskLevel: string;
}
export interface backendInterface {
    getAllPredictions(): Promise<Array<Prediction>>;
    getPrediction(id: bigint): Promise<Prediction>;
    getPredictionsByRiskLevel(riskLevel: string): Promise<Array<Prediction>>;
    getSummaryStats(): Promise<SummaryStats>;
    getTotalCount(): Promise<bigint>;
    submitPrediction(p: Prediction): Promise<bigint>;
}
