import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPencil, faTrashCan } from "@fortawesome/free-solid-svg-icons";
import Tooltip from "@/ui/components/Tooltip";
import Button from "@/ui/components/Button";
import type { SuscriptionsTableProps } from "./types";

const SuscriptionsTable = ({
    suscriptions,
    currencySymbol,
    isRemovingSuscription,
    onEdit,
    onDelete,
}: SuscriptionsTableProps) => {
    return (
        <div className="min-h-0 flex-1 overflow-auto">
            <table className="w-full min-w-180 border-collapse bg-surface text-sm">
                <thead className="sticky top-0 z-10 bg-background text-text-secondary">
                    <tr>
                        <th className="px-4 py-3 text-left font-medium">Record name</th>
                        <th className="px-4 py-3 text-right font-medium">Amount</th>
                        <th className="px-4 py-3 text-right font-medium">Frequency days</th>
                        <th className="px-4 py-3 text-right font-medium">Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {!suscriptions.length && (
                        <tr>
                            <td
                                colSpan={4}
                                className="border-t border-text-secondary/10 px-4 py-8 text-center text-text-secondary"
                            >
                                No suscriptions found.
                            </td>
                        </tr>
                    )}

                    {suscriptions.map((suscription) => (
                        <tr
                            key={suscription.id}
                            className="border-t border-text-secondary/10"
                        >
                            <td className="px-4 py-3 text-text-primary">
                                {suscription.name}
                            </td>
                            <td className="px-4 py-3 text-right text-text-primary">
                                {currencySymbol} {suscription.amount.toFixed(2)}
                            </td>
                            <td className="px-4 py-3 text-right text-text-primary">
                                {suscription.frequency_days}
                            </td>
                            <td className="px-4 py-3">
                                <div className="flex justify-end gap-2">
                                    <Tooltip text="Edit">
                                        <Button
                                            variant="secondary"
                                            onClick={() => onEdit(suscription)}
                                        >
                                            <FontAwesomeIcon icon={faPencil} />
                                        </Button>
                                    </Tooltip>

                                    <Tooltip text="Delete">
                                        <Button
                                            variant="danger"
                                            disabled={isRemovingSuscription}
                                            onClick={() => onDelete(suscription.id)}
                                        >
                                            <FontAwesomeIcon icon={faTrashCan} />
                                        </Button>
                                    </Tooltip>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default SuscriptionsTable;
