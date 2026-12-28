import { useState } from "react";
import type { Suscription } from "@/core/business/suscription/types";
import useSuscriptionsPage from "./hooks/useSuscriptionsPage";
import Button from "@/ui/components/Button";
import SuscriptionForm from "./SuscriptionForm";
import SuscriptionsTable from "./components/SuscriptionsTable";

const Suscriptions = () => {
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [selectedSuscription, setSelectedSuscription] =
        useState<Suscription | undefined>(undefined);

    const {
        suscriptions,
        family,
        removeSuscription,
        isRemovingSuscription,
        isReady,
    } = useSuscriptionsPage();

    if (!isReady) return null;

    const openCreateSuscription = () => {
        setSelectedSuscription(undefined);
        setIsFormOpen(true);
    };

    const openEditSuscription = (suscription: Suscription) => {
        setSelectedSuscription(suscription);
        setIsFormOpen(true);
    };

    const closeForm = () => {
        setIsFormOpen(false);
        setSelectedSuscription(undefined);
    };

    return (
        <>
            <section className="flex min-h-0 flex-col overflow-hidden rounded-xl border border-text-secondary/10 bg-background">
                <div className="flex items-center justify-between gap-4 border-b border-text-secondary/10 p-4">
                    <h2 className="text-lg font-semibold text-text-primary">
                        Suscriptions
                    </h2>
                    <Button onClick={openCreateSuscription}>
                        Add suscription
                    </Button>
                </div>

                <SuscriptionsTable
                    suscriptions={suscriptions ?? []}
                    currencySymbol={family?.currencyType?.symbol}
                    isRemovingSuscription={isRemovingSuscription}
                    onEdit={openEditSuscription}
                    onDelete={(id) => removeSuscription({ id })}
                />
            </section>

            {isFormOpen && (
                <SuscriptionForm
                    suscription={selectedSuscription}
                    onClose={closeForm}
                />
            )}
        </>
    );
};

export default Suscriptions;
