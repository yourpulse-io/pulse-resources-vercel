"use client";

import { useMemo, useState } from "react";
import {
  RotateCcw,
  Copy,
  Check,
  TrendingUp,
  Wallet,
  AlertTriangle,
  PiggyBank,
  CalendarRange,
} from "lucide-react";

type CurrencyCode = "$" | "£" | "€" | "Rs" | "₱";

const CURRENCIES: CurrencyCode[] = ["$", "£", "€", "Rs", "₱"];

const DEFAULTS = {
  totalRooms: 20,
  rentPerBed: 550,
  occupancyRate: 85,
  costPerOccupied: 80,
  arrearsRate: 5,
};

export default function Calculator() {
  const [currency, setCurrency] = useState<CurrencyCode>("$");
  const [totalRooms, setTotalRooms] = useState(DEFAULTS.totalRooms);
  const [rentPerBed, setRentPerBed] = useState(DEFAULTS.rentPerBed);
  const [occupancyRate, setOccupancyRate] = useState(DEFAULTS.occupancyRate);
  const [costPerOccupied, setCostPerOccupied] = useState(
    DEFAULTS.costPerOccupied,
  );
  const [arrearsRate, setArrearsRate] = useState(DEFAULTS.arrearsRate);
  const [copied, setCopied] = useState(false);

  const results = useMemo(() => {
    const occupiedBeds = (totalRooms * occupancyRate) / 100;

    const grossPotential = totalRooms * rentPerBed;
    const billedRevenue = occupiedBeds * rentPerBed;
    const collectedRevenue = billedRevenue * (1 - arrearsRate / 100);

    const vacancyAndArrearsLoss = grossPotential - collectedRevenue;
    const operatingCosts = occupiedBeds * costPerOccupied;
    const netProfit = collectedRevenue - operatingCosts;
    const annualRevenue = collectedRevenue * 12;

    return {
      occupiedBeds,
      grossPotential,
      collectedRevenue,
      vacancyAndArrearsLoss,
      netProfit,
      annualRevenue,
    };
  }, [totalRooms, rentPerBed, occupancyRate, costPerOccupied, arrearsRate]);

  const fmt = (value: number) => {
    const rounded = Math.round(value);
    const withCommas = rounded.toLocaleString("en-US");
    return `${currency}${withCommas}`;
  };

  const resetDefaults = () => {
    setTotalRooms(DEFAULTS.totalRooms);
    setRentPerBed(DEFAULTS.rentPerBed);
    setOccupancyRate(DEFAULTS.occupancyRate);
    setCostPerOccupied(DEFAULTS.costPerOccupied);
    setArrearsRate(DEFAULTS.arrearsRate);
    setCurrency("$");
  };

  const copySummary = async () => {
    const summary = [
      "Accommodation Occupancy & Revenue Summary",
      "-----------------------------------------",
      `Total Rooms / Beds: ${totalRooms}`,
      `Avg Monthly Rent per Bed: ${fmt(rentPerBed)}`,
      `Current Occupancy Rate: ${occupancyRate}%`,
      `Operating Cost per Occupied Bed: ${fmt(costPerOccupied)}`,
      `Late Rent / Arrears Rate: ${arrearsRate}%`,
      "",
      `Gross Potential Monthly Rent: ${fmt(results.grossPotential)}`,
      `Actual Collected Monthly Revenue: ${fmt(results.collectedRevenue)}`,
      `Monthly Vacancy & Arrears Loss: ${fmt(results.vacancyAndArrearsLoss)}`,
      `Estimated Net Monthly Operating Profit: ${fmt(results.netProfit)}`,
      `Annual Revenue Projection: ${fmt(results.annualRevenue)}`,
      "",
      "Calculated with Accommodation Ops Tools — powered by PulseHub (https://yourpulse.io)",
    ].join("\n");

    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
      {/* Inputs */}
      <div className="rounded-2xl border border-border bg-card p-6 shadow-sm lg:col-span-2">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="text-lg font-semibold text-foreground">
            Your property inputs
          </h3>
          <div className="flex items-center gap-1 self-stretch rounded-lg bg-muted p-1 sm:self-auto">
            {CURRENCIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCurrency(c)}
                aria-pressed={currency === c}
                className={`h-8 flex-1 rounded-md px-2 text-sm font-semibold transition sm:min-w-[2rem] sm:flex-none ${
                  currency === c
                    ? "bg-card text-primary shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <SliderField
            label="Total Rooms / Beds"
            value={totalRooms}
            min={1}
            max={500}
            step={1}
            allowOverMax
            onChange={setTotalRooms}
          />
          <SliderField
            label="Average Monthly Rent per Bed/Room"
            value={rentPerBed}
            min={0}
            max={5000}
            step={10}
            prefix={currency}
            allowOverMax
            onChange={setRentPerBed}
          />
          <SliderField
            label="Current Occupancy Rate"
            value={occupancyRate}
            min={0}
            max={100}
            step={1}
            suffix="%"
            onChange={setOccupancyRate}
          />
          <SliderField
            label="Operating & Utility Costs per Occupied Bed"
            value={costPerOccupied}
            min={0}
            max={1000}
            step={5}
            prefix={currency}
            allowOverMax
            onChange={setCostPerOccupied}
          />
          <SliderField
            label="Average Late Rent / Arrears Rate"
            value={arrearsRate}
            min={0}
            max={100}
            step={1}
            suffix="%"
            onChange={setArrearsRate}
          />
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={resetDefaults}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-border bg-card px-4 py-2.5 text-sm font-semibold text-foreground transition hover:bg-muted"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Reset Defaults
          </button>
          <button
            type="button"
            onClick={copySummary}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                Copy Summary
              </>
            )}
          </button>
        </div>
      </div>

      {/* Outputs */}
      <div className="space-y-4 lg:col-span-3">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <ResultCard
            icon={<TrendingUp className="h-5 w-5" aria-hidden="true" />}
            label="Gross Potential Monthly Rent"
            hint="At 100% occupancy"
            value={fmt(results.grossPotential)}
            tone="neutral"
          />
          <ResultCard
            icon={<Wallet className="h-5 w-5" aria-hidden="true" />}
            label="Actual Collected Monthly Revenue"
            hint="After occupancy & arrears"
            value={fmt(results.collectedRevenue)}
            tone="primary"
          />
          <ResultCard
            icon={<AlertTriangle className="h-5 w-5" aria-hidden="true" />}
            label="Monthly Vacancy & Arrears Loss"
            hint="What you're leaving on the table"
            value={fmt(results.vacancyAndArrearsLoss)}
            tone="amber"
          />
          <ResultCard
            icon={<PiggyBank className="h-5 w-5" aria-hidden="true" />}
            label="Estimated Net Monthly Operating Profit"
            hint="Collected revenue minus operating costs"
            value={fmt(results.netProfit)}
            tone={results.netProfit >= 0 ? "primary" : "red"}
          />
        </div>

        <div className="rounded-2xl border border-black/10 bg-gradient-to-br from-[#b94400] to-[#d95800] p-6 text-white shadow-sm">
          <div className="flex items-center gap-2 text-white/80">
            <CalendarRange className="h-5 w-5" aria-hidden="true" />
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em]">
              Annual Revenue Projection
            </span>
          </div>
          <p className="mt-2 font-display text-4xl font-semibold tracking-tight">
            {fmt(results.annualRevenue)}
          </p>
          <p className="mt-1 text-sm text-white/80">
            Based on {Math.round(results.occupiedBeds).toLocaleString("en-US")}{" "}
            occupied of {totalRooms.toLocaleString("en-US")} beds at{" "}
            {occupancyRate}% occupancy, held steady for 12 months.
          </p>
        </div>
      </div>
    </div>
  );
}

function SliderField({
  label,
  value,
  min,
  max,
  step,
  prefix,
  suffix,
  allowOverMax = false,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  prefix?: string;
  suffix?: string;
  // When true, the slider's `max` is only a convenient drag range: the number
  // field accepts any value at or above `min` (e.g. rent above the slider cap).
  // Percentages leave this off so they stay capped at 100.
  allowOverMax?: boolean;
  onChange: (value: number) => void;
}) {
  // Number field: floor at min, cap at max only when it's a real limit.
  const clampInput = (n: number) =>
    allowOverMax ? Math.max(min, n) : Math.min(max, Math.max(min, n));

  // Slider thumb stays within the track even when the typed value exceeds max.
  const sliderValue = Math.min(max, Math.max(min, value));

  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-3">
        <label className="text-sm font-medium text-foreground">{label}</label>
        <div className="flex items-center rounded-lg border border-border bg-card focus-within:border-primary focus-within:ring-1 focus-within:ring-primary">
          {prefix ? (
            <span className="pl-2.5 text-sm text-muted-foreground">
              {prefix}
            </span>
          ) : null}
          <input
            type="number"
            min={min}
            max={allowOverMax ? undefined : max}
            step={step}
            value={value}
            onChange={(e) => {
              const next = e.target.value === "" ? min : Number(e.target.value);
              if (!Number.isNaN(next)) onChange(clampInput(next));
            }}
            className="w-24 bg-transparent px-2 py-1.5 text-right text-sm font-semibold text-foreground outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
          />
          {suffix ? (
            <span className="pr-2.5 text-sm text-muted-foreground">
              {suffix}
            </span>
          ) : null}
        </div>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={sliderValue}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-label={label}
      />
    </div>
  );
}

const TONES = {
  neutral: "border-border bg-card text-muted-foreground",
  primary: "border-primary/20 bg-primary/5 text-primary",
  amber: "border-[#f3d08a] bg-[#fff6e6] text-[#9a6b00]",
  red: "border-destructive/20 bg-destructive/5 text-destructive",
} as const;

function ResultCard({
  icon,
  label,
  hint,
  value,
  tone,
}: {
  icon: React.ReactNode;
  label: string;
  hint: string;
  value: string;
  tone: keyof typeof TONES;
}) {
  return (
    <div className={`rounded-2xl border p-5 shadow-sm ${TONES[tone]}`}>
      <div className="flex items-center gap-2">
        {icon}
        <h3 className="text-sm font-semibold leading-tight text-foreground">
          {label}
        </h3>
      </div>
      <p className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground">
        {value}
      </p>
      <p className="mt-1 text-xs text-muted-foreground">{hint}</p>
    </div>
  );
}
