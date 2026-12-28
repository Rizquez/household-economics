import { deleteSuscription } from "@/core/business/suscription/services";
import type { DeleteSuscriptionRequest } from "@/core/business/suscription/types";
import { useModal } from "@/ui/contexts/ModalContext/hooks/useModal";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { SUSCRIPTIONS_QUERY_KEY } from "./constants";

const useRemoveSuscription = () => {
    const queryClient = useQueryClient();
    const { showLoading, showModal, closeModal } = useModal();

    return useMutation({
        mutationFn: (request: DeleteSuscriptionRequest) => deleteSuscription.execute(request),

        onMutate: () =>{
            showLoading("Removing Suscription", "Please wait...");
        },

        onSuccess: async ()=> {

            void queryClient.invalidateQueries({
                queryKey: [SUSCRIPTIONS_QUERY_KEY],
            }),

            closeModal();
        },

        onError: (error) => {
            showModal({
                type: "error",
                title: "Remove suscription",
                message: error.message,
            });
        },
    });
};

export default useRemoveSuscription;