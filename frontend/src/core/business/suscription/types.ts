export type Suscription = {
    id: number;
    name: string;
    amount: number;
    frequency_days: number;
    family_id: number;
};

export type CreateSuscriptionRequest = {
    name: string;
    amount: number;
    frequency_days: number;
};

export type UpdateSuscriptionRequest = CreateSuscriptionRequest & {
    id: number;
};

export type DeleteSuscriptionRequest = {
    id: number;
};
