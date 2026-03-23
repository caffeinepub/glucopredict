import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertCircle, BarChart3, BookOpen, CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";
import { MODEL_METRICS } from "../mlModel";

const steps = [
  {
    num: "01",
    title: "Data Collection & Preprocessing",
    desc: "The Pima Indians Diabetes Dataset (768 samples, 8 features) is loaded and standardized. Each feature is normalized using z-score: z = (value − mean) / std to ensure no feature dominates due to scale.",
  },
  {
    num: "02",
    title: "Feature Standardization",
    desc: "All 8 input features are standardized using dataset-level mean and standard deviation values computed from the full 768-sample dataset. This helps the logistic regression converge faster.",
  },
  {
    num: "03",
    title: "Logistic Regression Training",
    desc: "The model learns weights (coefficients) for each feature by minimizing log-loss using gradient descent. The linear combination z = bias + Σ(wᵢ · xᵢ) is computed for each sample.",
  },
  {
    num: "04",
    title: "Sigmoid Activation",
    desc: "The sigmoid function P = 1 / (1 + e⁻ᶻ) maps the linear output to a probability between 0 and 1. Values ≥ 0.5 are classified as Diabetic.",
  },
  {
    num: "05",
    title: "Evaluation (80/20 Split)",
    desc: "The dataset is split: 80% (614 samples) for training, 20% (154 samples) for testing. We evaluate accuracy, precision, recall, F1-score, and AUC-ROC on the held-out test set.",
  },
];

const metrics = [
  {
    label: "Accuracy",
    value: `${MODEL_METRICS.accuracy}%`,
    color: "oklch(0.50 0.09 205)",
    desc: "Overall correct predictions",
  },
  {
    label: "Precision",
    value: `${MODEL_METRICS.precision}%`,
    color: "oklch(0.48 0.18 250)",
    desc: "Positive predictions that were correct",
  },
  {
    label: "Recall",
    value: `${MODEL_METRICS.recall}%`,
    color: "oklch(0.62 0.14 163)",
    desc: "Actual diabetics correctly identified",
  },
  {
    label: "F1 Score",
    value: `${MODEL_METRICS.f1Score}%`,
    color: "oklch(0.64 0.12 65)",
    desc: "Harmonic mean of precision & recall",
  },
  {
    label: "AUC-ROC",
    value: MODEL_METRICS.aucRoc.toString(),
    color: "oklch(0.55 0.12 200)",
    desc: "Area under ROC curve",
  },
];

export function Research() {
  const { tp, fp, fn, tn } = MODEL_METRICS.confusionMatrix;

  return (
    <div className="max-w-5xl mx-auto px-6 py-8 space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="flex items-center gap-2 mb-1">
          <BookOpen
            className="w-5 h-5"
            style={{ color: "oklch(0.50 0.09 205)" }}
          />
          <h1 className="text-2xl font-bold">Research & ML Methodology</h1>
        </div>
        <p className="text-muted-foreground text-sm">
          Detailed explanation of the machine learning model, dataset, and
          performance metrics powering GlucoPredict.
        </p>
      </motion.div>

      {/* Dataset Info */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="text-base">
            Pima Indians Diabetes Dataset
          </CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2 text-sm">
            <p className="text-muted-foreground">
              Originally from the National Institute of Diabetes and Digestive
              and Kidney Diseases. The dataset contains diagnostic measurements
              from female patients of Pima Indian heritage, aged 21 years or
              older.
            </p>
            <ul className="space-y-1">
              {[
                ["Total Samples", "768"],
                [
                  "Features",
                  "8 (Pregnancies, Glucose, Blood Pressure, Skin Thickness, Insulin, BMI, Diabetes Pedigree Function, Age)",
                ],
                ["Target Classes", "2 — Diabetic (1), Non-Diabetic (0)"],
                ["Positive Cases", "268 (34.9%)"],
                ["Negative Cases", "500 (65.1%)"],
                ["Source", "UCI Machine Learning Repository"],
              ].map(([k, v]) => (
                <li key={k} className="flex gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 text-green-500 flex-shrink-0" />
                  <span>
                    <strong>{k}:</strong> {v}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div
            className="rounded-lg p-4"
            style={{ background: "oklch(0.94 0.015 220)" }}
          >
            <h4 className="font-semibold text-sm mb-2">Class Distribution</h4>
            <div className="space-y-2">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span>Non-Diabetic</span>
                  <span className="font-medium">500 (65.1%)</span>
                </div>
                <div className="w-full bg-white rounded-full h-4">
                  <div
                    className="h-4 rounded-full"
                    style={{
                      width: "65.1%",
                      background: "oklch(0.62 0.14 163)",
                    }}
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span>Diabetic</span>
                  <span className="font-medium">268 (34.9%)</span>
                </div>
                <div className="w-full bg-white rounded-full h-4">
                  <div
                    className="h-4 rounded-full"
                    style={{
                      width: "34.9%",
                      background: "oklch(0.64 0.12 65)",
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* How Logistic Regression Works */}
      <div>
        <h2 className="text-lg font-bold mb-3">
          How Logistic Regression Works
        </h2>
        <div className="space-y-3">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
            >
              <Card className="shadow-card">
                <CardContent className="pt-4 flex gap-4">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
                    style={{ background: "oklch(0.50 0.09 205)" }}
                  >
                    {step.num}
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm mb-1">{step.title}</h3>
                    <p className="text-sm text-muted-foreground">{step.desc}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Model Metrics */}
      <div>
        <h2 className="text-lg font-bold mb-3">Model Performance Metrics</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {metrics.map((m) => (
            <Card key={m.label} className="shadow-card text-center">
              <CardContent className="pt-4 pb-3">
                <div
                  className="text-2xl font-black mb-1"
                  style={{ color: m.color }}
                >
                  {m.value}
                </div>
                <div className="text-xs font-semibold">{m.label}</div>
                <div className="text-xs text-muted-foreground mt-0.5">
                  {m.desc}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Confusion Matrix */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <BarChart3
              className="w-4 h-4"
              style={{ color: "oklch(0.50 0.09 205)" }}
            />
            Confusion Matrix (310 test samples — 20% split)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-2 max-w-sm mx-auto">
            <div />
            <div className="text-center text-xs font-semibold text-muted-foreground py-2">
              Predicted: Positive
            </div>
            <div className="text-center text-xs font-semibold text-muted-foreground py-2">
              Predicted: Negative
            </div>

            <div className="text-xs font-semibold text-muted-foreground flex items-center justify-end pr-2">
              Actual: Positive
            </div>
            <div
              className="rounded-lg p-4 text-center"
              style={{ background: "oklch(0.62 0.14 163 / 0.15)" }}
            >
              <div
                className="text-2xl font-black"
                style={{ color: "oklch(0.62 0.14 163)" }}
              >
                {tp}
              </div>
              <div className="text-xs font-medium">True Positive</div>
            </div>
            <div
              className="rounded-lg p-4 text-center"
              style={{ background: "oklch(0.64 0.12 65 / 0.1)" }}
            >
              <div
                className="text-2xl font-black"
                style={{ color: "oklch(0.64 0.12 65)" }}
              >
                {fn}
              </div>
              <div className="text-xs font-medium">False Negative</div>
            </div>

            <div className="text-xs font-semibold text-muted-foreground flex items-center justify-end pr-2">
              Actual: Negative
            </div>
            <div
              className="rounded-lg p-4 text-center"
              style={{ background: "oklch(0.64 0.12 65 / 0.1)" }}
            >
              <div
                className="text-2xl font-black"
                style={{ color: "oklch(0.64 0.12 65)" }}
              >
                {fp}
              </div>
              <div className="text-xs font-medium">False Positive</div>
            </div>
            <div
              className="rounded-lg p-4 text-center"
              style={{ background: "oklch(0.62 0.14 163 / 0.15)" }}
            >
              <div
                className="text-2xl font-black"
                style={{ color: "oklch(0.62 0.14 163)" }}
              >
                {tn}
              </div>
              <div className="text-xs font-medium">True Negative</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Interpretation */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="text-base">
            How to Interpret Predictions
          </CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div
            className="rounded-lg p-4 space-y-1"
            style={{ background: "oklch(0.62 0.14 163 / 0.1)" }}
          >
            <Badge className="bg-green-100 text-green-700 border-green-200">
              Low Risk (0–35%)
            </Badge>
            <p className="text-xs text-muted-foreground">
              Low probability of diabetes. Maintain healthy lifestyle and
              regular monitoring.
            </p>
          </div>
          <div
            className="rounded-lg p-4 space-y-1"
            style={{ background: "oklch(0.68 0.16 30 / 0.1)" }}
          >
            <Badge className="bg-yellow-100 text-yellow-700 border-yellow-200">
              Medium Risk (35–65%)
            </Badge>
            <p className="text-xs text-muted-foreground">
              Moderate risk. Consult a physician for detailed blood work and
              lifestyle advice.
            </p>
          </div>
          <div
            className="rounded-lg p-4 space-y-1"
            style={{ background: "oklch(0.64 0.12 65 / 0.1)" }}
          >
            <Badge className="bg-orange-100 text-orange-700 border-orange-200">
              High Risk (&gt;65%)
            </Badge>
            <p className="text-xs text-muted-foreground">
              High probability of diabetes. Immediate medical consultation
              strongly recommended.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Disclaimer */}
      <div
        className="rounded-lg p-4 flex gap-3 text-sm"
        style={{
          background: "oklch(0.94 0.015 220)",
          borderLeft: "4px solid oklch(0.50 0.09 205)",
        }}
        data-ocid="research.disclaimer.panel"
      >
        <AlertCircle
          className="w-5 h-5 flex-shrink-0 mt-0.5"
          style={{ color: "oklch(0.50 0.09 205)" }}
        />
        <div>
          <strong>Disclaimer:</strong> GlucoPredict is an educational tool built
          for demonstration purposes. The predictions made by this system are
          based on statistical models and should NOT be used as a substitute for
          professional medical advice, diagnosis, or treatment. Always consult a
          qualified healthcare professional.
        </div>
      </div>
    </div>
  );
}
