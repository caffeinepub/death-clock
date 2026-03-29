import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Calendar,
  CalendarDays,
  CheckCircle,
  Clock,
  Gift,
  Hash,
  RefreshCw,
  Target,
  Timer,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";

interface AgeResult {
  years: number;
  months: number;
  days: number;
  weeks: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calculateAge(dob: Date): AgeResult {
  const now = new Date();
  const diffMs = now.getTime() - dob.getTime();
  const diffSeconds = Math.floor(diffMs / 1000);
  const diffMinutes = Math.floor(diffSeconds / 60);
  const diffHours = Math.floor(diffMinutes / 60);
  const diffDays = Math.floor(diffHours / 24);
  const diffWeeks = Math.floor(diffDays / 7);

  // Calculate exact years and months
  let years = now.getFullYear() - dob.getFullYear();
  let months = now.getMonth() - dob.getMonth();
  if (months < 0 || (months === 0 && now.getDate() < dob.getDate())) {
    years--;
    months += 12;
  }
  if (now.getDate() < dob.getDate()) {
    months--;
    if (months < 0) months = 11;
  }
  const totalMonths = years * 12 + months;

  return {
    years,
    months: totalMonths,
    days: diffDays,
    weeks: diffWeeks,
    hours: diffHours,
    minutes: diffMinutes,
    seconds: diffSeconds,
  };
}

const features = [
  {
    icon: <Zap className="w-5 h-5" />,
    title: "Instant Calculation",
    desc: "Get your age in milliseconds",
  },
  {
    icon: <Hash className="w-5 h-5" />,
    title: "Multiple Units",
    desc: "Years, months, days, hours & more",
  },
  {
    icon: <RefreshCw className="w-5 h-5" />,
    title: "Real-time Update",
    desc: "Accurate to the current second",
  },
  {
    icon: <Target className="w-5 h-5" />,
    title: "Precise Results",
    desc: "Exact calculations guaranteed",
  },
  {
    icon: <Gift className="w-5 h-5" />,
    title: "Free to Use",
    desc: "No sign-up, always free",
  },
];

const metrics = [
  { key: "years", label: "Years", icon: <CalendarDays className="w-5 h-5" /> },
  { key: "months", label: "Months", icon: <Calendar className="w-5 h-5" /> },
  { key: "days", label: "Days", icon: <CalendarDays className="w-5 h-5" /> },
  { key: "weeks", label: "Weeks", icon: <CalendarDays className="w-5 h-5" /> },
  { key: "hours", label: "Hours", icon: <Clock className="w-5 h-5" /> },
  { key: "minutes", label: "Minutes", icon: <Timer className="w-5 h-5" /> },
  { key: "seconds", label: "Seconds", icon: <Clock className="w-5 h-5" /> },
];

function formatNumber(n: number): string {
  return n.toLocaleString();
}

export default function App() {
  const [dob, setDob] = useState("");
  const [result, setResult] = useState<AgeResult | null>(null);
  const [error, setError] = useState("");
  const resultsRef = useRef<HTMLDivElement>(null);

  const today = new Date().toISOString().split("T")[0];

  function handleCalculate() {
    setError("");
    if (!dob) {
      setError("Please enter your date of birth.");
      return;
    }
    const dobDate = new Date(dob);
    if (dobDate >= new Date()) {
      setError("Date of birth cannot be in the future.");
      return;
    }
    setResult(calculateAge(dobDate));
    setTimeout(() => {
      resultsRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  }

  function handleReset() {
    setDob("");
    setResult(null);
    setError("");
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-header-bg shadow-md">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-primary/20 flex items-center justify-center">
              <CalendarDays className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-white tracking-tight">
              AgeCalc
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a
              href="#home"
              data-ocid="nav.home.link"
              className="text-white/80 hover:text-white text-sm font-medium transition-colors"
            >
              Home
            </a>
            <a
              href="#how-it-works"
              data-ocid="nav.howitworks.link"
              className="text-white/80 hover:text-white text-sm font-medium transition-colors"
            >
              How It Works
            </a>
            <a
              href="#features"
              data-ocid="nav.features.link"
              className="text-white/80 hover:text-white text-sm font-medium transition-colors"
            >
              Features
            </a>
          </nav>
          <Button
            data-ocid="nav.calculate.button"
            onClick={() =>
              document
                .getElementById("calculator")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-semibold px-5 py-2 rounded-full"
          >
            Calculate Now
          </Button>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section id="home" className="py-20 px-6 text-center">
          <div className="max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block text-xs font-semibold tracking-widest uppercase bg-accent text-accent-foreground px-4 py-1.5 rounded-full mb-6">
                Free Age Calculator
              </span>
              <h1 className="text-4xl md:text-5xl font-bold text-primary mb-5 leading-tight">
                Calculate Your{" "}
                <span className="text-foreground">Exact Age</span>
              </h1>
              <p className="text-muted-foreground text-lg leading-relaxed max-w-xl mx-auto">
                Discover your precise age in years, months, days, weeks, hours,
                minutes and seconds instantly. Fast, accurate & completely free.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Calculator Card */}
        <section id="calculator" className="pb-16 px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-xl mx-auto"
          >
            <div className="bg-card rounded-2xl shadow-card border border-border p-8">
              <div className="mb-6">
                <Label
                  htmlFor="dob"
                  className="block text-xs font-bold tracking-widest uppercase text-muted-foreground mb-3"
                >
                  Date of Birth
                </Label>
                <div className="relative">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                  <input
                    id="dob"
                    type="date"
                    data-ocid="dob.input"
                    value={dob}
                    onChange={(e) => {
                      setDob(e.target.value);
                      setError("");
                    }}
                    max={today}
                    className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                  />
                </div>
                <AnimatePresence>
                  {error && (
                    <motion.p
                      data-ocid="dob.error_state"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="text-destructive text-xs mt-2 font-medium"
                    >
                      {error}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
              <Button
                data-ocid="calculator.submit_button"
                onClick={handleCalculate}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3.5 rounded-xl text-base shadow-md hover:shadow-card-hover transition-all"
              >
                Calculate My Age Now
              </Button>
              {result && (
                <button
                  type="button"
                  data-ocid="calculator.reset.button"
                  onClick={handleReset}
                  className="w-full mt-3 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Reset
                </button>
              )}
            </div>
          </motion.div>
        </section>

        {/* Results */}
        <AnimatePresence>
          {result && (
            <section ref={resultsRef} id="results" className="pb-20 px-6">
              <div className="max-w-4xl mx-auto">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="flex items-center gap-3 mb-8 justify-center">
                    <div className="h-px flex-1 bg-border max-w-16" />
                    <h2 className="text-sm font-bold tracking-widest uppercase text-muted-foreground">
                      Your Age Results
                    </h2>
                    <div className="h-px flex-1 bg-border max-w-16" />
                  </div>

                  {/* Top 4 */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    {metrics.slice(0, 4).map((m, i) => (
                      <motion.div
                        key={m.key}
                        data-ocid={`result.${m.key}.card`}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: i * 0.07 }}
                        className="bg-card rounded-2xl border border-border p-6 text-center shadow-card hover:shadow-card-hover transition-shadow"
                      >
                        <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center text-accent-foreground mx-auto mb-4">
                          {m.icon}
                        </div>
                        <div className="text-2xl md:text-3xl font-bold text-primary mb-1">
                          {formatNumber(result[m.key as keyof AgeResult])}
                        </div>
                        <div className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">
                          {m.label}
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Bottom 3 */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {metrics.slice(4).map((m, i) => (
                      <motion.div
                        key={m.key}
                        data-ocid={`result.${m.key}.card`}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: (i + 4) * 0.07 }}
                        className="bg-card rounded-2xl border border-border p-6 text-center shadow-card hover:shadow-card-hover transition-shadow"
                      >
                        <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center text-accent-foreground mx-auto mb-4">
                          {m.icon}
                        </div>
                        <div className="text-2xl md:text-3xl font-bold text-primary mb-1">
                          {formatNumber(result[m.key as keyof AgeResult])}
                        </div>
                        <div className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">
                          {m.label}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </section>
          )}
        </AnimatePresence>

        {/* How It Works */}
        <section
          id="how-it-works"
          className="py-20 px-6 bg-card border-y border-border"
        >
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl font-bold text-foreground mb-3">
              How It Works
            </h2>
            <p className="text-muted-foreground mb-12 max-w-md mx-auto">
              Three simple steps to discover your exact age in every unit of
              time.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  num: "01",
                  title: "Enter Your Birthday",
                  desc: "Pick your date of birth using the calendar picker above.",
                },
                {
                  num: "02",
                  title: "Click Calculate",
                  desc: 'Hit the "Calculate My Age Now" button instantly.',
                },
                {
                  num: "03",
                  title: "View All Results",
                  desc: "See your age in years, months, weeks, days, hours, minutes and seconds.",
                },
              ].map((step) => (
                <div
                  key={step.num}
                  className="flex flex-col items-center gap-4"
                >
                  <div className="w-14 h-14 rounded-2xl bg-accent flex items-center justify-center">
                    <span className="text-lg font-bold text-primary">
                      {step.num}
                    </span>
                  </div>
                  <h3 className="font-bold text-foreground">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="py-20 px-6">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl font-bold text-foreground mb-3">
                Key Features
              </h2>
              <p className="text-muted-foreground">
                Everything you need for precise age calculation.
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
              {features.map((f, i) => (
                <motion.div
                  key={f.title}
                  data-ocid={`feature.item.${i + 1}`}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="flex flex-col items-center text-center gap-3 p-5 rounded-2xl bg-card border border-border shadow-card hover:shadow-card-hover transition-shadow"
                >
                  <div className="w-11 h-11 rounded-xl bg-accent flex items-center justify-center text-accent-foreground">
                    {f.icon}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-sm">
                      {f.title}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                      {f.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Fun facts banner */}
        <section className="py-12 px-6 bg-header-bg">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              {[
                { val: "7+", label: "Time Units" },
                { val: "100%", label: "Accurate" },
                { val: "0s", label: "Load Time" },
                { val: "Free", label: "Always" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-3xl font-bold text-white mb-1">
                    {stat.val}
                  </div>
                  <div className="text-white/60 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Accuracy note */}
        <section className="py-12 px-6">
          <div className="max-w-3xl mx-auto bg-accent/40 rounded-2xl p-8 border border-accent flex gap-4 items-start">
            <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center flex-shrink-0">
              <CheckCircle className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="font-bold text-foreground mb-2">
                Highly Accurate Results
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Our calculator uses your exact date of birth and computes the
                precise difference to today's date down to the very second.
                Whether you're checking your age for a passport, a birthday
                milestone, or just curiosity — you'll always get the most
                accurate result possible.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-footer-bg py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex flex-col items-center md:items-start gap-2">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
                  <CalendarDays className="w-4 h-4 text-white" />
                </div>
                <span className="text-lg font-bold text-white">AgeCalc</span>
              </div>
              <p className="text-white/50 text-sm max-w-xs text-center md:text-left">
                The most accurate free age calculator on the web. Calculate your
                age in any unit of time instantly.
              </p>
            </div>
            <div className="flex gap-8 text-sm text-white/50">
              <a href="#home" className="hover:text-white transition-colors">
                Home
              </a>
              <a
                href="#how-it-works"
                className="hover:text-white transition-colors"
              >
                How It Works
              </a>
              <a
                href="#features"
                className="hover:text-white transition-colors"
              >
                Features
              </a>
            </div>
          </div>
          <div className="mt-8 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-white/40">
            <span>
              © {new Date().getFullYear()} AgeCalc. All rights reserved.
            </span>
            <span>
              Built with love using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors underline underline-offset-2"
              >
                caffeine.ai
              </a>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
