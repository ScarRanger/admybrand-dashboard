"use client";

import React, { useEffect, useState, useRef } from "react";
import { cn } from "@/lib/utils";

interface AnimatedNumberProps {
  value: number | string;
  className?: string;
  duration?: number; // animation duration in milliseconds
  format?: "number" | "currency" | "percentage";
  prefix?: string;
  suffix?: string;
}

export function AnimatedNumber({ 
  value, 
  className, 
  duration = 1000,
  format = "number",
  prefix = "",
  suffix = ""
}: AnimatedNumberProps) {
  const [displayValue, setDisplayValue] = useState<number>(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const displayValueRef = useRef<number>(0);

  // Extract numeric value from string if needed
  const numericValue = typeof value === "string" 
    ? parseFloat(value.replace(/[^0-9.-]+/g, ""))
    : value;

  // Update ref when displayValue changes
  useEffect(() => {
    displayValueRef.current = displayValue;
  }, [displayValue]);

  useEffect(() => {
    if (isNaN(numericValue)) return;

    // Avoid unnecessary animations for very small differences
    const currentDisplayValue = displayValueRef.current;
    if (Math.abs(numericValue - currentDisplayValue) < 0.01) return;

    setIsAnimating(true);
    const startValue = currentDisplayValue;
    const endValue = numericValue;
    const startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function (ease-out)
      const easeOut = 1 - Math.pow(1 - progress, 3);
      
      const currentValue = startValue + (endValue - startValue) * easeOut;
      setDisplayValue(currentValue);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        // Set the final value precisely to avoid floating point issues
        setDisplayValue(endValue);
        setIsAnimating(false);
      }
    };

    requestAnimationFrame(animate);
  }, [numericValue, duration]); // Remove displayValue from dependencies

  const formatValue = (val: number) => {
    // Round to avoid floating point precision issues
    const roundedVal = Math.round(val * 100) / 100;
    
    switch (format) {
      case "currency":
        return roundedVal.toLocaleString(undefined, { 
          minimumFractionDigits: 2, 
          maximumFractionDigits: 2 
        });
      case "percentage":
        return roundedVal.toFixed(2);
      case "number":
      default:
        return Math.round(roundedVal).toLocaleString();
    }
  };

  return (
    <span 
      className={cn(
        "transition-all duration-200",
        isAnimating && "text-blue-600 dark:text-blue-400",
        className
      )}
    >
      {prefix}{formatValue(displayValue)}{suffix}
    </span>
  );
}
