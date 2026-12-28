import type { Suscription } from "@/core/business/suscription/types";

export type SuscriptionsTableProps = {
    suscriptions: Suscription[];
    currencySymbol?: string;
    isRemovingSuscription: boolean;
    onEdit: (suscription: Suscription) => void;
    onDelete: (id: number) => void;
};
