import type { Suscription } from "@/core/business/suscription/types";

export type SuscriptionFormProps = {
    onClose: () => void;
    suscription?: Suscription;
};
