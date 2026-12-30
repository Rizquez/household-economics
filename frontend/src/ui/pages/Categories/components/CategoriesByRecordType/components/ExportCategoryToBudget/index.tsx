import { useState } from "react";
import Button from "@/ui/components/Button";
import Select from "@/ui/components/Select";
import type { ExportCategoryToBudgetProps } from "./types";

const ExportCategoryToBudget = ({
  categoryId,
  disabled,
  onExport,
  onCancel,
}: ExportCategoryToBudgetProps) => {
  const currentYear = new Date().getFullYear();
  const years = [currentYear, currentYear + 1];
  const [year, setYear] = useState(String(currentYear));
  const selectedYear = Number(year);
  const isValidYear = years.includes(selectedYear);
  const selectId = `export-category-year-${categoryId}`;

  return (
    <div className="flex flex-wrap items-center justify-end gap-2">
      <Select
        id={selectId}
        value={year}
        options={years.map((option) => ({
          label: String(option),
          value: option,
        }))}
        onChange={(value) => setYear(String(value))}
      />

      <Button
        type="button"
        disabled={disabled || !isValidYear}
        onClick={() => onExport(selectedYear)}
      >
        Export
      </Button>

      <Button
        type="button"
        variant="secondary"
        disabled={disabled}
        onClick={onCancel}
      >
        Cancel
      </Button>
    </div>
  );
};

export default ExportCategoryToBudget;
