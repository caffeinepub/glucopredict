import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Database, TrendingUp } from "lucide-react";
import { motion } from "motion/react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { FEATURE_IMPORTANCE } from "../mlModel";

const FEATURE_STATS = [
  { feature: "Pregnancies", min: 0, max: 17, mean: 3.845, std: 3.369 },
  { feature: "Glucose", min: 0, max: 199, mean: 120.894, std: 31.973 },
  { feature: "Blood Pressure", min: 0, max: 122, mean: 69.105, std: 19.356 },
  { feature: "Skin Thickness", min: 0, max: 99, mean: 20.536, std: 15.952 },
  { feature: "Insulin", min: 0, max: 846, mean: 79.799, std: 115.244 },
  { feature: "BMI", min: 0, max: 67.1, mean: 31.993, std: 7.884 },
  {
    feature: "Diabetes Pedigree",
    min: 0.078,
    max: 2.42,
    mean: 0.4719,
    std: 0.3313,
  },
  { feature: "Age", min: 21, max: 81, mean: 33.241, std: 11.76 },
];

const SAMPLE_DATA = [
  {
    id: 1,
    pregnancies: 6,
    glucose: 148,
    bp: 72,
    skin: 35,
    insulin: 0,
    bmi: 33.6,
    dpf: 0.627,
    age: 50,
    outcome: 1,
  },
  {
    id: 2,
    pregnancies: 1,
    glucose: 85,
    bp: 66,
    skin: 29,
    insulin: 0,
    bmi: 26.6,
    dpf: 0.351,
    age: 31,
    outcome: 0,
  },
  {
    id: 3,
    pregnancies: 8,
    glucose: 183,
    bp: 64,
    skin: 0,
    insulin: 0,
    bmi: 23.3,
    dpf: 0.672,
    age: 32,
    outcome: 1,
  },
  {
    id: 4,
    pregnancies: 1,
    glucose: 89,
    bp: 66,
    skin: 23,
    insulin: 94,
    bmi: 28.1,
    dpf: 0.167,
    age: 21,
    outcome: 0,
  },
  {
    id: 5,
    pregnancies: 0,
    glucose: 137,
    bp: 40,
    skin: 35,
    insulin: 168,
    bmi: 43.1,
    dpf: 2.288,
    age: 33,
    outcome: 1,
  },
  {
    id: 6,
    pregnancies: 5,
    glucose: 116,
    bp: 74,
    skin: 0,
    insulin: 0,
    bmi: 25.6,
    dpf: 0.201,
    age: 30,
    outcome: 0,
  },
  {
    id: 7,
    pregnancies: 3,
    glucose: 78,
    bp: 50,
    skin: 32,
    insulin: 88,
    bmi: 31.0,
    dpf: 0.248,
    age: 26,
    outcome: 1,
  },
  {
    id: 8,
    pregnancies: 10,
    glucose: 115,
    bp: 0,
    skin: 0,
    insulin: 0,
    bmi: 35.3,
    dpf: 0.134,
    age: 29,
    outcome: 0,
  },
  {
    id: 9,
    pregnancies: 2,
    glucose: 197,
    bp: 70,
    skin: 45,
    insulin: 543,
    bmi: 30.5,
    dpf: 0.158,
    age: 53,
    outcome: 1,
  },
  {
    id: 10,
    pregnancies: 8,
    glucose: 125,
    bp: 96,
    skin: 0,
    insulin: 0,
    bmi: 0,
    dpf: 0.232,
    age: 54,
    outcome: 1,
  },
];

const COLORS = [
  "oklch(0.50 0.09 205)",
  "oklch(0.48 0.18 250)",
  "oklch(0.62 0.14 163)",
  "oklch(0.64 0.12 65)",
  "oklch(0.68 0.16 30)",
  "oklch(0.55 0.12 190)",
  "oklch(0.58 0.15 270)",
  "oklch(0.52 0.10 170)",
];

export function DataAnalysis() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-8 space-y-8">
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-center gap-2 mb-1">
          <Database
            className="w-5 h-5"
            style={{ color: "oklch(0.50 0.09 205)" }}
          />
          <h1 className="text-2xl font-bold">Data Analysis</h1>
        </div>
        <p className="text-muted-foreground text-sm">
          Comprehensive analysis of the Pima Indians Diabetes Dataset used to
          train GlucoPredict.
        </p>
      </motion.div>

      {/* Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          {
            label: "Total Samples",
            value: "768",
            color: "oklch(0.50 0.09 205)",
          },
          {
            label: "Diabetic",
            value: "268 (34.9%)",
            color: "oklch(0.64 0.12 65)",
          },
          {
            label: "Non-Diabetic",
            value: "500 (65.1%)",
            color: "oklch(0.62 0.14 163)",
          },
          { label: "Features", value: "8", color: "oklch(0.48 0.18 250)" },
        ].map((item) => (
          <Card key={item.label} className="shadow-card text-center">
            <CardContent className="pt-4 pb-3">
              <div
                className="text-2xl font-black"
                style={{ color: item.color }}
              >
                {item.value}
              </div>
              <div className="text-xs text-muted-foreground">{item.label}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Feature Stats Table */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="text-base">Feature Statistics</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table data-ocid="datastats.table">
            <TableHeader>
              <TableRow>
                <TableHead>Feature</TableHead>
                <TableHead className="text-right">Min</TableHead>
                <TableHead className="text-right">Max</TableHead>
                <TableHead className="text-right">Mean</TableHead>
                <TableHead className="text-right">Std Dev</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {FEATURE_STATS.map((row) => (
                <TableRow key={row.feature}>
                  <TableCell className="font-medium text-sm">
                    {row.feature}
                  </TableCell>
                  <TableCell className="text-right text-sm text-muted-foreground">
                    {row.min}
                  </TableCell>
                  <TableCell className="text-right text-sm text-muted-foreground">
                    {row.max}
                  </TableCell>
                  <TableCell className="text-right text-sm font-medium">
                    {row.mean.toFixed(3)}
                  </TableCell>
                  <TableCell className="text-right text-sm text-muted-foreground">
                    {row.std.toFixed(3)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Feature Importance Chart */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <TrendingUp
              className="w-4 h-4"
              style={{ color: "oklch(0.50 0.09 205)" }}
            />
            Feature Importance (Logistic Regression Weights)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart
              data={FEATURE_IMPORTANCE}
              layout="vertical"
              margin={{ left: 120, right: 30 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                type="number"
                tickFormatter={(v) => `${v}%`}
                tick={{ fontSize: 11 }}
              />
              <YAxis
                type="category"
                dataKey="feature"
                width={120}
                tick={{ fontSize: 11 }}
              />
              <Tooltip formatter={(v) => [`${v}%`, "Importance"]} />
              <Bar dataKey="importance" radius={[0, 4, 4, 0]}>
                {FEATURE_IMPORTANCE.map((_, i) => (
                  <Cell
                    key={FEATURE_IMPORTANCE[i].feature}
                    fill={COLORS[i % COLORS.length]}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Distribution Info */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <Card className="shadow-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Glucose Distribution</CardTitle>
          </CardHeader>
          <CardContent className="text-xs space-y-1">
            <p className="text-muted-foreground">
              Glucose is the strongest predictor of diabetes (38.2% importance).
            </p>
            <p>
              <strong>Normal:</strong> 70–99 mg/dL (fasting)
            </p>
            <p>
              <strong>Pre-diabetic:</strong> 100–125 mg/dL
            </p>
            <p>
              <strong>Diabetic:</strong> ≥126 mg/dL
            </p>
            <p className="text-muted-foreground">
              Dataset mean: 120.9 mg/dL (near pre-diabetic threshold)
            </p>
          </CardContent>
        </Card>
        <Card className="shadow-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">BMI Distribution</CardTitle>
          </CardHeader>
          <CardContent className="text-xs space-y-1">
            <p className="text-muted-foreground">
              BMI is the second strongest predictor (22.9% importance).
            </p>
            <p>
              <strong>Underweight:</strong> &lt;18.5
            </p>
            <p>
              <strong>Normal:</strong> 18.5–24.9
            </p>
            <p>
              <strong>Overweight:</strong> 25–29.9
            </p>
            <p>
              <strong>Obese:</strong> ≥30
            </p>
            <p className="text-muted-foreground">
              Dataset mean BMI: 32.0 (obese range)
            </p>
          </CardContent>
        </Card>
        <Card className="shadow-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Age Distribution</CardTitle>
          </CardHeader>
          <CardContent className="text-xs space-y-1">
            <p className="text-muted-foreground">
              All participants are ≥21 years (Pima Indian women).
            </p>
            <p>
              <strong>Range:</strong> 21–81 years
            </p>
            <p>
              <strong>Mean:</strong> 33.2 years
            </p>
            <p>
              <strong>Std Dev:</strong> 11.8 years
            </p>
            <p className="text-muted-foreground">
              Younger population — age importance is 10.6%
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Sample Data Table */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="text-base">
            Sample Dataset Preview (First 10 Rows)
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0 overflow-x-auto">
          <Table data-ocid="sample.table">
            <TableHeader>
              <TableRow>
                <TableHead className="text-xs">#</TableHead>
                <TableHead className="text-xs">Preg</TableHead>
                <TableHead className="text-xs">Glucose</TableHead>
                <TableHead className="text-xs">BP</TableHead>
                <TableHead className="text-xs">Skin</TableHead>
                <TableHead className="text-xs">Insulin</TableHead>
                <TableHead className="text-xs">BMI</TableHead>
                <TableHead className="text-xs">DPF</TableHead>
                <TableHead className="text-xs">Age</TableHead>
                <TableHead className="text-xs">Outcome</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {SAMPLE_DATA.map((row, i) => (
                <TableRow key={row.id} data-ocid={`sample.item.${i + 1}`}>
                  <TableCell className="text-xs text-muted-foreground">
                    {row.id}
                  </TableCell>
                  <TableCell className="text-xs">{row.pregnancies}</TableCell>
                  <TableCell className="text-xs">{row.glucose}</TableCell>
                  <TableCell className="text-xs">{row.bp}</TableCell>
                  <TableCell className="text-xs">{row.skin}</TableCell>
                  <TableCell className="text-xs">{row.insulin}</TableCell>
                  <TableCell className="text-xs">{row.bmi}</TableCell>
                  <TableCell className="text-xs">{row.dpf}</TableCell>
                  <TableCell className="text-xs">{row.age}</TableCell>
                  <TableCell className="text-xs">
                    <span
                      className="font-semibold"
                      style={{
                        color:
                          row.outcome === 1
                            ? "oklch(0.64 0.12 65)"
                            : "oklch(0.62 0.14 163)",
                      }}
                    >
                      {row.outcome === 1 ? "Diabetic" : "Non-Diabetic"}
                    </span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
