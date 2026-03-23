import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
  Tooltip as UITooltip,
} from "@/components/ui/tooltip";
import {
  AlertTriangle,
  Brain,
  CheckCircle2,
  Info,
  Loader2,
  Target,
  TrendingUp,
  XCircle,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { toast } from "sonner";
import {
  useGetAllPredictions,
  useGetSummaryStats,
  useSubmitPrediction,
} from "../hooks/useQueries";
import {
  FEATURE_IMPORTANCE,
  MODEL_METRICS,
  type PredictionInput,
  predict,
} from "../mlModel";

const SAMPLE_ANALYSES = [
  {
    id: "P001",
    date: "2024-03-15",
    age: 50,
    glucose: 148,
    bmi: 33.6,
    prediction: "Diabetic",
    risk: 72,
  },
  {
    id: "P002",
    date: "2024-03-14",
    age: 31,
    glucose: 85,
    bmi: 26.6,
    prediction: "Non-Diabetic",
    risk: 18,
  },
  {
    id: "P003",
    date: "2024-03-14",
    age: 32,
    glucose: 183,
    bmi: 23.3,
    prediction: "Diabetic",
    risk: 81,
  },
  {
    id: "P004",
    date: "2024-03-13",
    age: 28,
    glucose: 89,
    bmi: 28.1,
    prediction: "Non-Diabetic",
    risk: 24,
  },
  {
    id: "P005",
    date: "2024-03-12",
    age: 43,
    glucose: 137,
    bmi: 43.1,
    prediction: "Diabetic",
    risk: 68,
  },
];

const glucoseTrend = [
  { day: "Mon", glucose: 120, bmi: 28 },
  { day: "Tue", glucose: 135, bmi: 28.5 },
  { day: "Wed", glucose: 148, bmi: 29 },
  { day: "Thu", glucose: 127, bmi: 28.8 },
  { day: "Fri", glucose: 139, bmi: 29.2 },
  { day: "Sat", glucose: 142, bmi: 29.5 },
  { day: "Sun", glucose: 130, bmi: 29.1 },
];

const defaultForm: PredictionInput = {
  pregnancies: 2,
  glucose: 120,
  bloodPressure: 70,
  skinThickness: 20,
  insulin: 80,
  bmi: 28.5,
  diabetesPedigreeFunction: 0.47,
  age: 33,
};

type FieldConfig = {
  key: keyof PredictionInput;
  label: string;
  unit: string;
  min: number;
  max: number;
  step: number;
  tooltip: string;
  integer?: boolean;
};

const FIELDS: FieldConfig[] = [
  {
    key: "pregnancies",
    label: "Pregnancies",
    unit: "count",
    min: 0,
    max: 17,
    step: 1,
    tooltip: "Number of times pregnant (0-17)",
    integer: true,
  },
  {
    key: "glucose",
    label: "Glucose",
    unit: "mg/dL",
    min: 0,
    max: 200,
    step: 1,
    tooltip:
      "Plasma glucose concentration after 2h oral glucose tolerance test",
  },
  {
    key: "bloodPressure",
    label: "Blood Pressure",
    unit: "mmHg",
    min: 0,
    max: 122,
    step: 1,
    tooltip: "Diastolic blood pressure",
  },
  {
    key: "skinThickness",
    label: "Skin Thickness",
    unit: "mm",
    min: 0,
    max: 99,
    step: 1,
    tooltip: "Triceps skin fold thickness",
  },
  {
    key: "insulin",
    label: "Insulin",
    unit: "µU/mL",
    min: 0,
    max: 846,
    step: 1,
    tooltip: "2-Hour serum insulin level",
  },
  {
    key: "bmi",
    label: "BMI",
    unit: "kg/m²",
    min: 10,
    max: 70,
    step: 0.1,
    tooltip: "Body mass index (weight in kg / height in m²)",
  },
  {
    key: "diabetesPedigreeFunction",
    label: "Diabetes Pedigree",
    unit: "score",
    min: 0.08,
    max: 2.42,
    step: 0.01,
    tooltip: "Diabetes pedigree function — genetic influence score",
  },
  {
    key: "age",
    label: "Age",
    unit: "years",
    min: 21,
    max: 81,
    step: 1,
    tooltip: "Age in years",
    integer: true,
  },
];

function RiskBadge({ risk }: { risk: string }) {
  if (risk === "High")
    return (
      <Badge className="bg-orange-100 text-orange-700 border-orange-200">
        High Risk
      </Badge>
    );
  if (risk === "Medium")
    return (
      <Badge className="bg-yellow-100 text-yellow-700 border-yellow-200">
        Medium Risk
      </Badge>
    );
  return (
    <Badge className="bg-green-100 text-green-700 border-green-200">
      Low Risk
    </Badge>
  );
}

export function Dashboard() {
  const [form, setForm] = useState<PredictionInput>(defaultForm);
  const [result, setResult] = useState<ReturnType<typeof predict> | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const { data: allPredictions } = useGetAllPredictions();
  const { data: summaryStats } = useGetSummaryStats();
  const submitMutation = useSubmitPrediction();

  function handleChange(key: keyof PredictionInput, value: string) {
    const field = FIELDS.find((f) => f.key === key);
    const parsed = field?.integer
      ? Number.parseInt(value)
      : Number.parseFloat(value);
    setForm((prev) => ({ ...prev, [key]: Number.isNaN(parsed) ? 0 : parsed }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsAnalyzing(true);
    await new Promise((r) => setTimeout(r, 800));
    const output = predict(form);
    setResult(output);
    setIsAnalyzing(false);

    // Save to backend
    submitMutation.mutate(
      {
        age: BigInt(Math.round(form.age)),
        bmi: form.bmi,
        probability: output.probability,
        diabetesPedigreeFunction: form.diabetesPedigreeFunction,
        prediction: output.prediction,
        skinThickness: form.skinThickness,
        bloodPressure: form.bloodPressure,
        pregnancies: BigInt(Math.round(form.pregnancies)),
        glucose: form.glucose,
        insulin: form.insulin,
        timestamp: BigInt(Date.now()) * 1_000_000n,
        riskLevel: output.riskLevel,
      },
      {
        onSuccess: () => toast.success("Prediction saved to database"),
        onError: () => toast.error("Failed to save prediction"),
      },
    );
  }

  const totalCount = summaryStats?.totalPredictions ?? BigInt(5);
  const avgProb = summaryStats?.averageProbability ?? 0.457;

  // Use backend data if available, else sample
  const analyses =
    allPredictions && allPredictions.length > 0
      ? allPredictions.slice(0, 10).map((p, i) => ({
          id: `P${String(i + 1).padStart(3, "0")}`,
          date: new Date(Number(p.timestamp) / 1_000_000).toLocaleDateString(),
          age: Number(p.age),
          glucose: p.glucose,
          bmi: p.bmi,
          prediction: p.prediction,
          risk: Math.round(p.probability * 100),
        }))
      : SAMPLE_ANALYSES;

  return (
    <TooltipProvider>
      <div>
        {/* Hero */}
        <div
          className="w-full py-10 text-center"
          style={{ background: "oklch(0.94 0.015 220)" }}
        >
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1
              className="text-4xl font-bold mb-2"
              style={{ color: "oklch(0.18 0.02 270)" }}
            >
              Diabetes Disease Prediction System
            </h1>
            <p className="text-muted-foreground mb-1 text-base">
              Enter patient health metrics to predict diabetes risk using
              machine learning
            </p>
            <p
              className="font-semibold text-sm tracking-wide"
              style={{ color: "oklch(0.50 0.09 205)" }}
            >
              Accurate. Secure. Reliable. Healthcare Solutions.
            </p>
          </motion.div>
        </div>

        {/* Main content */}
        <div className="max-w-7xl mx-auto px-6 py-6 grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-6">
          {/* Left: Form */}
          <div className="space-y-4">
            <Card className="shadow-card">
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <Brain
                    className="w-4 h-4"
                    style={{ color: "oklch(0.50 0.09 205)" }}
                  />
                  Patient Health Data
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-3">
                  {FIELDS.map((field) => (
                    <div key={field.key}>
                      <div className="flex items-center gap-1 mb-1">
                        <Label
                          htmlFor={field.key}
                          className="text-xs font-medium"
                        >
                          {field.label}
                          <span className="text-muted-foreground ml-1">
                            ({field.unit})
                          </span>
                        </Label>
                        <UITooltip>
                          <TooltipTrigger asChild>
                            <Info className="w-3 h-3 text-muted-foreground cursor-help" />
                          </TooltipTrigger>
                          <TooltipContent className="max-w-48 text-xs">
                            {field.tooltip}
                          </TooltipContent>
                        </UITooltip>
                      </div>
                      <Input
                        id={field.key}
                        data-ocid={`predict.${field.key}.input`}
                        type="number"
                        min={field.min}
                        max={field.max}
                        step={field.step}
                        value={form[field.key]}
                        onChange={(e) =>
                          handleChange(field.key, e.target.value)
                        }
                        className="h-8 text-sm"
                      />
                    </div>
                  ))}
                  <Button
                    type="submit"
                    data-ocid="predict.analyze.submit_button"
                    className="w-full mt-2 text-white"
                    style={{ background: "oklch(0.48 0.18 250)" }}
                    disabled={isAnalyzing}
                  >
                    {isAnalyzing ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />{" "}
                        Analyzing...
                      </>
                    ) : (
                      "Analyze Health Data"
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Result Card */}
            <AnimatePresence>
              {result && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card
                    className="shadow-card border-2"
                    style={{
                      borderColor:
                        result.riskLevel === "High"
                          ? "oklch(0.64 0.12 65)"
                          : result.riskLevel === "Medium"
                            ? "oklch(0.68 0.16 30)"
                            : "oklch(0.62 0.14 163)",
                    }}
                    data-ocid="predict.result.card"
                  >
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm flex items-center gap-2">
                        {result.prediction === "Diabetic" ? (
                          <AlertTriangle className="w-4 h-4 text-orange-500" />
                        ) : (
                          <CheckCircle2 className="w-4 h-4 text-green-500" />
                        )}
                        Prediction Result
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="text-center">
                        <div
                          className="text-2xl font-bold"
                          style={{
                            color:
                              result.prediction === "Diabetic"
                                ? "oklch(0.64 0.12 65)"
                                : "oklch(0.62 0.14 163)",
                          }}
                        >
                          {result.prediction}
                        </div>
                        <div className="text-3xl font-black mt-1">
                          {(result.probability * 100).toFixed(1)}%
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Probability Score
                        </div>
                      </div>
                      {/* Risk gauge bar */}
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span className="text-muted-foreground">
                            Risk Level
                          </span>
                          <RiskBadge risk={result.riskLevel} />
                        </div>
                        <div className="w-full bg-muted rounded-full h-3">
                          <div
                            className="h-3 rounded-full transition-all"
                            style={{
                              width: `${result.probability * 100}%`,
                              background:
                                result.riskLevel === "High"
                                  ? "oklch(0.64 0.12 65)"
                                  : result.riskLevel === "Medium"
                                    ? "oklch(0.68 0.16 30)"
                                    : "oklch(0.62 0.14 163)",
                            }}
                          />
                        </div>
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>0%</span>
                          <span>50%</span>
                          <span>100%</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right: Dashboard */}
          <div className="space-y-5">
            {/* KPI row */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-semibold text-sm text-foreground">
                  Prediction Results Dashboard
                </h2>
                <div className="flex items-center gap-2">
                  <span
                    className="text-xs px-2 py-1 rounded border text-muted-foreground"
                    style={{ borderColor: "oklch(0.92 0.01 250)" }}
                  >
                    Data filter: Past Week
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <Card className="shadow-card" data-ocid="dashboard.risk.card">
                  <CardContent className="pt-4 pb-3">
                    <div className="text-xs text-muted-foreground mb-1">
                      Diabetes Risk
                    </div>
                    <div
                      className="text-3xl font-black"
                      style={{ color: "oklch(0.64 0.12 65)" }}
                    >
                      {Math.round(avgProb * 100)}%
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">
                      Average across all patients
                    </div>
                  </CardContent>
                </Card>
                <Card
                  className="shadow-card"
                  data-ocid="dashboard.confidence.card"
                >
                  <CardContent className="pt-4 pb-3">
                    <div className="text-xs text-muted-foreground mb-1">
                      Prediction Confidence
                    </div>
                    <div
                      className="text-3xl font-black flex items-center gap-1"
                      style={{ color: "oklch(0.62 0.14 163)" }}
                    >
                      <CheckCircle2 className="w-5 h-5" />
                      {MODEL_METRICS.accuracy.toFixed(1)}%
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">
                      Model accuracy
                    </div>
                  </CardContent>
                </Card>
                <Card
                  className="shadow-card"
                  data-ocid="dashboard.metrics.card"
                >
                  <CardContent className="pt-4 pb-3">
                    <div className="text-xs text-muted-foreground mb-1">
                      Model Metrics
                    </div>
                    <div
                      className="text-3xl font-black"
                      style={{ color: "oklch(0.50 0.09 205)" }}
                    >
                      {MODEL_METRICS.aucRoc}
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">
                      AUC-ROC Score
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Charts row */}
            <div className="grid grid-cols-2 gap-3">
              <Card className="shadow-card">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Target
                      className="w-4 h-4"
                      style={{ color: "oklch(0.50 0.09 205)" }}
                    />
                    Feature Importance
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={180}>
                    <BarChart
                      data={FEATURE_IMPORTANCE}
                      layout="vertical"
                      margin={{ left: 80, right: 10 }}
                    >
                      <CartesianGrid
                        strokeDasharray="3 3"
                        stroke="oklch(0.92 0.01 250)"
                      />
                      <XAxis
                        type="number"
                        tick={{ fontSize: 10 }}
                        tickFormatter={(v) => `${v}%`}
                      />
                      <YAxis
                        type="category"
                        dataKey="feature"
                        tick={{ fontSize: 10 }}
                        width={80}
                      />
                      <Tooltip formatter={(v) => [`${v}%`, "Importance"]} />
                      <Bar
                        dataKey="importance"
                        fill="oklch(0.50 0.09 205)"
                        radius={[0, 3, 3, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="shadow-card">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <TrendingUp
                      className="w-4 h-4"
                      style={{ color: "oklch(0.48 0.18 250)" }}
                    />
                    Glucose &amp; BMI Over Time
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={180}>
                    <LineChart
                      data={glucoseTrend}
                      margin={{ left: 0, right: 10 }}
                    >
                      <CartesianGrid
                        strokeDasharray="3 3"
                        stroke="oklch(0.92 0.01 250)"
                      />
                      <XAxis dataKey="day" tick={{ fontSize: 10 }} />
                      <YAxis tick={{ fontSize: 10 }} />
                      <Tooltip />
                      <Legend wrapperStyle={{ fontSize: 10 }} />
                      <Line
                        type="monotone"
                        dataKey="glucose"
                        stroke="oklch(0.50 0.09 205)"
                        strokeWidth={2}
                        dot={false}
                        name="Glucose"
                      />
                      <Line
                        type="monotone"
                        dataKey="bmi"
                        stroke="oklch(0.48 0.18 250)"
                        strokeWidth={2}
                        dot={false}
                        name="BMI"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-2 gap-3">
              <Card className="shadow-card">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Dataset Statistics</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Total Samples</span>
                    <span className="font-semibold">768</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Diabetic</span>
                    <span
                      className="font-semibold"
                      style={{ color: "oklch(0.64 0.12 65)" }}
                    >
                      268 (34.9%)
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Non-Diabetic</span>
                    <span
                      className="font-semibold"
                      style={{ color: "oklch(0.62 0.14 163)" }}
                    >
                      500 (65.1%)
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Features</span>
                    <span className="font-semibold">8</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">
                      Total Predictions
                    </span>
                    <span className="font-semibold">{String(totalCount)}</span>
                  </div>
                </CardContent>
              </Card>
              <Card className="shadow-card">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">
                    Age & Gender Distribution
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Age Range</span>
                    <span className="font-semibold">21–81 years</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Mean Age</span>
                    <span className="font-semibold">33.2 years</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Population</span>
                    <span className="font-semibold">Female (Pima Indian)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Mean Glucose</span>
                    <span className="font-semibold">120.9 mg/dL</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Mean BMI</span>
                    <span className="font-semibold">32.0 kg/m²</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recent analyses table */}
            <Card className="shadow-card">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Recent Analyses</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <Table data-ocid="analyses.table">
                  <TableHeader>
                    <TableRow>
                      <TableHead className="text-xs">Patient ID</TableHead>
                      <TableHead className="text-xs">Date</TableHead>
                      <TableHead className="text-xs">Age</TableHead>
                      <TableHead className="text-xs">Glucose</TableHead>
                      <TableHead className="text-xs">BMI</TableHead>
                      <TableHead className="text-xs">Prediction</TableHead>
                      <TableHead className="text-xs">Risk %</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {analyses.map((row, i) => (
                      <TableRow
                        key={row.id}
                        data-ocid={`analyses.item.${i + 1}`}
                      >
                        <TableCell className="text-xs font-medium">
                          {row.id}
                        </TableCell>
                        <TableCell className="text-xs text-muted-foreground">
                          {row.date}
                        </TableCell>
                        <TableCell className="text-xs">{row.age}</TableCell>
                        <TableCell className="text-xs">
                          {row.glucose} mg/dL
                        </TableCell>
                        <TableCell className="text-xs">{row.bmi}</TableCell>
                        <TableCell className="text-xs">
                          <span
                            className={`font-medium ${
                              row.prediction === "Diabetic"
                                ? "text-orange-600"
                                : "text-green-600"
                            }`}
                          >
                            {row.prediction}
                          </span>
                        </TableCell>
                        <TableCell className="text-xs">
                          <span
                            className="font-bold"
                            style={{
                              color:
                                row.risk > 65
                                  ? "oklch(0.64 0.12 65)"
                                  : row.risk > 35
                                    ? "oklch(0.68 0.16 30)"
                                    : "oklch(0.62 0.14 163)",
                            }}
                          >
                            {row.risk}%
                          </span>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </TooltipProvider>
  );
}
