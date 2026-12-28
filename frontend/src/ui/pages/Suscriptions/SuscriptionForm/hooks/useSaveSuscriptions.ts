import type {
    CreateSuscriptionRequest,
} from "@/core/business/suscription/types";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useModal } from "@/ui/contexts/ModalContext/hooks/useModal";
import { createSuscription } from "@/core/business/suscription/services";
import { SUSCRIPTIONS_QUERY_KEY } from "../../hooks/constants";

type SaveSuscription = CreateSuscriptionRequest;

const useSaveSuscriptions = () => {
    const queryClient = useQueryClient();
    const { showLoading, showModal, closeModal } = useModal();

    return useMutation({
        mutationFn: (request: SaveSuscription) => {
            return createSuscription.execute(request)
        },

        onMutate: () => {
            showLoading(
                "Creating suscription, please wait..."
            );
        },

        onSuccess: async () =>{
            await Promise.all([
                queryClient.invalidateQueries({
                    queryKey: [
                        SUSCRIPTIONS_QUERY_KEY
                    ],
                }),
            ]);

            closeModal();
        },

        onError: (error) => {
            showModal({
                type: "error",
                title: "Suscriptions",
                message: error.message,
            });
        },
    });
};

export default useSaveSuscriptions;
