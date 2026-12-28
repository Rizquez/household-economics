import Input from "@/ui/components/Input";
import useSuscriptionForm from "./hooks/useSuscriptionForm";
import NumberInput from "@/ui/components/NumberInput";
import Button from "@/ui/components/Button";
import type { SuscriptionFormProps } from "./types";

const SuscriptionForm = (props: SuscriptionFormProps) => {
    const {
        name,
        amount,
        frequency_days,
        isSaving,
        isEditing,
        formError,
        handleSubmit,
        setName,
        setAmount,
        setFrequencyDays,
        hasFieldError,
        clearFieldError,
    } = useSuscriptionForm(props);

    return (
        <div className="fixed inset-0 z-70 flex items-center justify-center bg-black/40 p-6">
            <div className="flex max-h-[80vh] w-full max-w-2xl flex-col overflow-y-auto rounded-xl bg-surface p-6 shadow-xl">
                <h2 className="text-lg font-semibold text-text-primary">
                    {isEditing ? "Edit suscription" : "Add suscription"}
                </h2>

                <form
                    onSubmit={handleSubmit}
                    className="mt-6 flex min-h-0 flex-col gap-6"
                >
                    <div className="grid gap-4 md:grid-cols-2">
                        <Input
                            id="suscription-name"
                            label="Name"
                            placeholder="Streaming, Gym..."
                            value={name}
                            error={hasFieldError("name")}
                            onChange={(event) => {
                                setName(event.target.value);
                                clearFieldError("name");
                            }}
                        />

                        <NumberInput
                            id="suscription-amount"
                            label="Total amount"
                            step="0.01"
                            placeholder="0.00"
                            value={amount}
                            error={hasFieldError("amount")}
                            onChange={(event) => {
                                setAmount(event.target.value);
                                clearFieldError("amount");
                            }}
                        />

                        <NumberInput
                            id="suscription-frequency_days"
                            label="Days of charge frequency"
                            step="1"
                            placeholder="Days of frequency"
                            value={frequency_days}
                            error={hasFieldError("frequency_days")}
                            onChange={(event) => {
                                setFrequencyDays(event.target.value);
                                clearFieldError("frequency_days");
                            }}
                        />
                    </div>

                    <div className="flex flex-wrap items-center gap-4">
                        <Button type="submit" disabled={isSaving}>
                            {isSaving
                                ? "Saving..."
                                : isEditing
                                  ? "Save changes"
                                  : "Create"}
                        </Button>

                        <Button
                            type="button"
                            variant="secondary"
                            onClick={props.onClose}
                        >
                            Close
                        </Button>

                        {formError && (
                            <p className="w-full text-sm text-error">
                                {formError}
                            </p>
                        )}
                    </div>
                </form>
            </div>
        </div>
    );
};

export default SuscriptionForm;
