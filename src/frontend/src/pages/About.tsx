import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity, AlertCircle, Heart, Shield, Users } from "lucide-react";
import { motion } from "motion/react";

export function About() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-8 space-y-8">
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-center gap-2 mb-1">
          <Heart
            className="w-5 h-5"
            style={{ color: "oklch(0.50 0.09 205)" }}
          />
          <h1 className="text-2xl font-bold">About GlucoPredict</h1>
        </div>
        <p className="text-muted-foreground text-sm">
          Learn about this platform, diabetes, its risk factors, and important
          usage guidelines.
        </p>
      </motion.div>

      {/* What is GlucoPredict */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Activity
              className="w-4 h-4"
              style={{ color: "oklch(0.50 0.09 205)" }}
            />
            What is GlucoPredict?
          </CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground space-y-2">
          <p>
            GlucoPredict is an educational AI-powered diabetes prediction system
            built to demonstrate how machine learning can assist in early
            disease detection. It uses a logistic regression model trained on
            the Pima Indians Diabetes Dataset to predict the likelihood of
            diabetes based on 8 clinical measurements.
          </p>
          <p>
            The system is designed for medical students, data scientists, and
            healthcare enthusiasts who want to understand the intersection of
            machine learning and clinical medicine. Results are computed
            instantly in the browser using pre-trained model weights.
          </p>
          <ul className="list-disc list-inside space-y-1 mt-2">
            <li>Logistic regression model with 77.27% accuracy</li>
            <li>Based on the Pima Indians Diabetes Dataset (768 samples)</li>
            <li>No personal data stored without consent</li>
            <li>
              Built on the Internet Computer for decentralized infrastructure
            </li>
          </ul>
        </CardContent>
      </Card>

      {/* What is Diabetes */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Users
              className="w-4 h-4"
              style={{ color: "oklch(0.50 0.09 205)" }}
            />
            What is Diabetes?
          </CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div
            className="rounded-lg p-4 space-y-2"
            style={{ background: "oklch(0.94 0.015 220)" }}
          >
            <h3
              className="font-semibold"
              style={{ color: "oklch(0.50 0.09 205)" }}
            >
              Type 1 Diabetes
            </h3>
            <p className="text-muted-foreground text-xs">
              An autoimmune condition where the body's immune system attacks
              insulin-producing beta cells in the pancreas. Results in little to
              no insulin production. Typically diagnosed in children and young
              adults. Requires lifelong insulin therapy.
            </p>
            <ul className="text-xs space-y-1">
              <li>• Autoimmune destruction of beta cells</li>
              <li>• Insulin-dependent (daily injections/pump)</li>
              <li>• ~5–10% of all diabetes cases</li>
              <li>• Not preventable with lifestyle changes</li>
            </ul>
          </div>
          <div
            className="rounded-lg p-4 space-y-2"
            style={{ background: "oklch(0.94 0.015 220)" }}
          >
            <h3
              className="font-semibold"
              style={{ color: "oklch(0.48 0.18 250)" }}
            >
              Type 2 Diabetes
            </h3>
            <p className="text-muted-foreground text-xs">
              The most common form of diabetes (90–95% of cases). The body
              either doesn't produce enough insulin or cells don't respond
              properly (insulin resistance). Strongly linked to lifestyle
              factors. Often preventable and manageable through diet and
              exercise.
            </p>
            <ul className="text-xs space-y-1">
              <li>• Insulin resistance or insufficient insulin</li>
              <li>• Managed with lifestyle, oral meds, or insulin</li>
              <li>• ~90–95% of all diabetes cases</li>
              <li>• Largely preventable with healthy habits</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      {/* Risk Factors */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Shield
              className="w-4 h-4"
              style={{ color: "oklch(0.64 0.12 65)" }}
            />
            Risk Factors for Diabetes
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            {[
              {
                title: "Genetic Factors",
                items: [
                  "Family history of diabetes",
                  "Genetic predisposition",
                  "Diabetes pedigree function",
                  "Ethnicity (Pima Indian, South Asian)",
                ],
                color: "oklch(0.50 0.09 205)",
              },
              {
                title: "Lifestyle Factors",
                items: [
                  "Overweight / obesity (BMI ≥ 30)",
                  "Physical inactivity",
                  "Unhealthy diet (high sugar)",
                  "Smoking",
                ],
                color: "oklch(0.64 0.12 65)",
              },
              {
                title: "Medical Factors",
                items: [
                  "High blood glucose (prediabetes)",
                  "High blood pressure",
                  "Gestational diabetes history",
                  "Polycystic ovary syndrome",
                ],
                color: "oklch(0.62 0.14 163)",
              },
            ].map((group) => (
              <div
                key={group.title}
                className="rounded-lg p-3 space-y-1"
                style={{ background: "oklch(0.95 0.01 230)" }}
              >
                <h4
                  className="font-semibold text-sm mb-2"
                  style={{ color: group.color }}
                >
                  {group.title}
                </h4>
                {group.items.map((item) => (
                  <div key={item} className="flex gap-2">
                    <span
                      className="flex-shrink-0"
                      style={{ color: group.color }}
                    >
                      •
                    </span>
                    <span className="text-muted-foreground">{item}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* When to See a Doctor */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="text-base">When to See a Doctor</CardTitle>
        </CardHeader>
        <CardContent className="text-sm space-y-2">
          <p className="text-muted-foreground">
            Seek medical advice if you experience any of the following symptoms:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {[
              "Frequent urination (polyuria)",
              "Excessive thirst (polydipsia)",
              "Unexplained weight loss",
              "Extreme hunger (polyphagia)",
              "Blurred vision",
              "Slow healing wounds",
              "Frequent infections",
              "Fatigue and irritability",
            ].map((symptom) => (
              <div key={symptom} className="flex items-center gap-2 text-xs">
                <div
                  className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                  style={{ background: "oklch(0.64 0.12 65)" }}
                />
                {symptom}
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground mt-3">
            Additionally, schedule regular diabetes screenings if you are over
            45, overweight, or have other risk factors — even without symptoms.
          </p>
        </CardContent>
      </Card>

      {/* Disclaimer */}
      <div
        className="rounded-lg p-4 flex gap-3 text-sm"
        style={{
          background: "oklch(0.94 0.015 220)",
          borderLeft: "4px solid oklch(0.64 0.12 65)",
        }}
        data-ocid="about.disclaimer.panel"
      >
        <AlertCircle
          className="w-5 h-5 flex-shrink-0 mt-0.5"
          style={{ color: "oklch(0.64 0.12 65)" }}
        />
        <div>
          <strong>Educational Purpose Only:</strong> GlucoPredict is built for
          educational and demonstration purposes only. This tool does NOT
          provide medical diagnoses. The predictions are based on a statistical
          model that achieves approximately 77.27% accuracy on test data. Never
          use this as a substitute for professional medical advice, diagnosis,
          or treatment. If you have health concerns, please consult a licensed
          healthcare professional immediately.
        </div>
      </div>
    </div>
  );
}
