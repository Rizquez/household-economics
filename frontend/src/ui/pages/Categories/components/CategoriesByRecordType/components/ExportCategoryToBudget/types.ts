export type ExportCategoryToBudgetProps = {
  categoryId: number;
  disabled: boolean;
  onExport: (year: number) => void;
  onCancel: () => void;
};
