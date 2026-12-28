import { useQuery } from "@tanstack/react-query";
import { getAllSuscriptions } from "@/core/business/suscription/services"
import { SUSCRIPTIONS_QUERY_KEY } from "./constants"

const useSuscription = () =>{
    const query = useQuery({
        queryKey: [
            SUSCRIPTIONS_QUERY_KEY,
        ],
        queryFn: () => getAllSuscriptions.execute(),
    });

    return {
        ...query,
        suscriptions: query.data,
    }
}

export default useSuscription;