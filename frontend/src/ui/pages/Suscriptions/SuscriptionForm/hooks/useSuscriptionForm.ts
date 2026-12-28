import { useState, type ComponentProps } from "react";
import useFormFieldError from "@/ui/hooks/useFormFieldError";
import useSaveSuscriptions from "./useSaveSuscriptions";
import useUpdateSuscription from "../../hooks/useUpdateSuscription";
import type { SuscriptionFormProps } from "../types";

type SuscriptionErrorField = "name" | "amount" | "frequency_days";

type SuscriptionValidationError = {
    field: SuscriptionErrorField;
    message: string;
};

const useSuscriptionForm = (props: SuscriptionFormProps) => {
    const [name, setName] = useState(props.suscription?.name ?? "");
    const [amount, setAmount] = useState(
        props.suscription?.amount.toString() ?? "",
    );
    const [frequency_days, setFrequencyDays] = useState(
        props.suscription?.frequency_days.toString() ?? "",
    );

    const {
        errorMessage: formError,
        showFieldError,
        clearFieldError,
        clearFormError,
        hasFieldError,
    } = useFormFieldError<SuscriptionErrorField>();

    const { mutate: createSuscription, isPending: isCreating } =
        useSaveSuscriptions();
    const { mutate: updateSuscription, isPending: isUpdating } =
        useUpdateSuscription();

    const isSaving = isCreating || isUpdating;
    const isEditing = Boolean(props.suscription);

    const resetForm = () => {
        setName("");
        setAmount("");
        setFrequencyDays("");
        clearFormError();
    };

    const validate = (): SuscriptionValidationError | null => {
        if (!name.trim()) {
            return { field: "name", message: "Please enter a name." };
        }

        if (name.trim().length > 50) {
            return {
                field: "name",
                message: "Name cannot contain more than 50 characters.",
            };
        }

        if (!amount) {
            return { field: "amount", message: "Please enter an amount." };
        }

        if (!Number.isFinite(Number(amount))) {
            return { field: "amount", message: "Please enter a valid number." };
        }

        if (Number(amount) <= 0) {
            return {
                field: "amount",
                message: "Please enter an amount greater than 0.",
            };
        }

        if (!frequency_days) {
            return {
                field: "frequency_days",
                message: "Please enter a valid frequency.",
            };
        }

        if (!Number.isFinite(Number(frequency_days))) {
            return {
                field: "frequency_days",
                message: "Please enter a valid number.",
            };
        }

        if (!Number.isInteger(Number(frequency_days))) {
            return {
                field: "frequency_days",
                message: "Please enter a valid integer number.",
            };
        }

        if (Number(frequency_days) <= 0) {
            return {
                field: "frequency_days",
                message: "Please enter a number of days greater than 0.",
            };
        }

        return null;
    };

    const handleSubmit: ComponentProps<"form">["onSubmit"] = (event) => {
        event.preventDefault();

        const validationError = validate();

        if (validationError) {
            showFieldError(validationError.field, validationError.message);
            return;
        }

        clearFormError();

        const payload = {
            name: name.trim(),
            amount: Number(amount),
            frequency_days: Number(frequency_days),
        };

        const mutationOptions = {
            onSuccess: () => {
                resetForm();
                props.onClose();
            },
        };

        if (props.suscription) {
            updateSuscription(
                { id: props.suscription.id, ...payload },
                mutationOptions,
            );
        } else {
            createSuscription(payload, mutationOptions);
        }
    };

    return {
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
    };
};

export default useSuscriptionForm;
