"use client";

import type { ProductOption, ProductVariant } from "@/lib/shopenup/product";
import {
  isOptionValueAvailable,
  sortProductOptions,
} from "@/lib/util/product-helpers";

type ProductVariantSelectorProps = {
  options: ProductOption[];
  variants: ProductVariant[];
  selectedOptions: Record<string, string>;
  onOptionChange: (optionId: string, value: string) => void;
};

export default function ProductVariantSelector({
  options,
  variants,
  selectedOptions,
  onOptionChange,
}: ProductVariantSelectorProps) {
  const selectableOptions = sortProductOptions(options).filter((option) => {
    const values = (option.values ?? []).filter(
      (value) =>
        value.value &&
        value.value.trim().toLowerCase() !== "default option value"
    );

    return values.length > 1;
  });

  if (selectableOptions.length === 0) {
    return null;
  }

  return (
    <div className="pdp-variants">
      {selectableOptions.map((option) => {
        const values = (option.values ?? []).filter(
          (value) =>
            value.value &&
            value.value.trim().toLowerCase() !== "default option value"
        );

        return (
          <div key={option.id} className="pdp-variant-group">
            <div className="pdp-variant-label-row">
              <span className="pdp-variant-label">{option.title}</span>
              {selectedOptions[option.id] ? (
                <span className="pdp-variant-selected">
                  {selectedOptions[option.id]}
                </span>
              ) : null}
            </div>

            <div className="pdp-variant-options">
              {values.map((value) => {
                const isSelected = selectedOptions[option.id] === value.value;
                const isAvailable = isOptionValueAvailable(
                  variants,
                  option.id,
                  value.value,
                  selectedOptions
                );

                return (
                  <button
                    key={value.id}
                    type="button"
                    className={`pdp-variant-option${
                      isSelected ? " is-selected" : ""
                    }${!isAvailable && !isSelected ? " is-unavailable" : ""}`}
                    disabled={!isAvailable && !isSelected}
                    aria-pressed={isSelected}
                    onClick={() => onOptionChange(option.id, value.value)}
                  >
                    {value.value}
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
