import { useModal } from "@/ui/contexts/ModalContext/hooks/useModal"
import useSuscription from "./useSuscription";
import useRemoveSuscription from "./useRemoveSuscription";
import { useEffect } from "react";
import useFamilyUser from "@/ui/hooks/useFamilyUser";

const useSuscriptionsPage = () => {
    const { showLoading, showModal, closeModal } = useModal();

    const {
        family,
        isPending: isLoadingFamily,
        isError: isFamilyError,
        error: familyError,
    } = useFamilyUser();

    const {
        suscriptions,
        isPending: isLoadingSuscriptions,
        isError: isSuscriptionError,
        error: suscriptionsError,
    } = useSuscription();

    const {
        mutate: removeSuscription,
        isPending: isRemovingSuscription,
    } = useRemoveSuscription();

    const isLoading =
    isLoadingFamily ||
    isLoadingSuscriptions;

    const hasError =
    isFamilyError ||
    isSuscriptionError;

    useEffect(() => {
        if (isLoading) {
          showLoading("Loading suscription", "Please wait...");
          return;
        }
        
        if (isRemovingSuscription) {
            showLoading("Removing suscription", "Please wait...");
            return;
        }
    
        if (hasError) {
          showModal({
            type: "error",
            title: "Suscription",
            message: 
            suscriptionsError?.message ?? 
            familyError?.message ??
            "Unexpected error",
          });
    
          return;
        }
    
        closeModal();
      }, [
        isLoadingSuscriptions,
        isRemovingSuscription,
        isLoadingFamily,
        isSuscriptionError,
        isFamilyError,
        suscriptionsError,
        familyError,
        showLoading,
        showModal,
        closeModal,
    ]);

    return {
        suscriptions,
        family,
        removeSuscription,
        isRemovingSuscription,
        isReady: !isLoadingSuscriptions && !isSuscriptionError && !isLoadingFamily &&!isFamilyError,
    };
};

export default useSuscriptionsPage;