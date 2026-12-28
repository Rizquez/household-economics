export type SuscriptionResponseDto = {
    id: number;
    name: string;
    amount: number;
    frequency_days: number;
    family_id: number;
};

export type SuscriptionRequestDto = {
    name: string;
    amount: number;
    frequency_days: number;
};
