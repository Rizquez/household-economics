import { updateSuscription } from "@/core/business/suscription/services";
import type { UpdateSuscriptionRequest } from "@/core/business/suscription/types";
import { useModal } from "@/ui/contexts/ModalContext/hooks/useModal";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { SUSCRIPTIONS_QUERY_KEY } from "./constants";

const useUpdateSuscription = () => {
    const queryClient = useQueryClient();
    const { showLoading, showModal, closeModal } = useModal();

    return useMutation({
        mutationFn: (request: UpdateSuscriptionRequest) =>
            updateSuscription.execute(request),

        onMutate: () => {
            showLoading("Updating suscription, please wait...");
        },

        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: [SUSCRIPTIONS_QUERY_KEY],
            });
            closeModal();
        },

        onError: (error) => {
            showModal({
                type: "error",
                title: "Update suscription",
                message: error.message,
            });
        },
    });
};

export default useUpdateSuscription;
