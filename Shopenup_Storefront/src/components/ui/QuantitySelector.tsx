"use client";

type QuantitySelectorProps = {
  value: number;
  min?: number;
  max?: number;
  onChange: (value: number) => void;
  disabled?: boolean;
  decrementDisabled?: boolean;
  incrementDisabled?: boolean;
  readOnly?: boolean;
  size?: "default" | "compact";
  className?: string;
  ariaLabel?: string;
};

export default function QuantitySelector({
  value,
  min = 1,
  max,
  onChange,
  disabled = false,
  decrementDisabled = false,
  incrementDisabled = false,
  readOnly = false,
  size = "default",
  className = "",
  ariaLabel = "Quantity",
}: QuantitySelectorProps) {
  const canDecrement = !disabled && !decrementDisabled && value > min;
  const canIncrement =
    !disabled &&
    !incrementDisabled &&
    (max == null || value < max);

  const handleDecrement = () => {
    if (!canDecrement) return;
    onChange(Math.max(min, value - 1));
  };

  const handleIncrement = () => {
    if (!canIncrement) return;
    onChange(max != null ? Math.min(max, value + 1) : value + 1);
  };

  const handleInputChange = (nextValue: string) => {
    const parsed = Number(nextValue.replace(/\D/g, "")) || min;
    const clamped =
      max != null ? Math.min(max, Math.max(min, parsed)) : Math.max(min, parsed);
    onChange(clamped);
  };

  return (
    <div
      className={`store-qty${size === "compact" ? " store-qty--compact" : ""}${
        className ? ` ${className}` : ""
      }`}
    >
      <button
        type="button"
        className="store-qty-btn store-qty-btn-dec"
        disabled={!canDecrement}
        onClick={handleDecrement}
        aria-label="Decrease quantity"
      >
        −
      </button>
      <input
        type="text"
        inputMode="numeric"
        pattern="[0-9]*"
        min={min}
        max={max}
        value={value}
        readOnly={readOnly || disabled}
        disabled={disabled}
        onChange={(event) => handleInputChange(event.target.value)}
        className="store-qty-value"
        aria-label={ariaLabel}
      />
      <button
        type="button"
        className="store-qty-btn store-qty-btn-inc"
        disabled={!canIncrement}
        onClick={handleIncrement}
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  );
}
