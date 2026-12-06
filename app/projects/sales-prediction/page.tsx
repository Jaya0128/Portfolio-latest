import type { Metadata } from "next";
import { SalesPredictionView } from "@/components/projects/SalesPredictionView";

export const metadata: Metadata = {
  title: "Sales Forecasting & Recommendation | Jaya Prabha",
  description:
    "3-step Analysis, Prediction, and Final Report case study for the XGBoost sales forecasting & recommendation project.",
};

export default function SalesPredictionPage() {
  return <SalesPredictionView />;
}
