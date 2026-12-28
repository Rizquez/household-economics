import httpClient from "@/core/client/httpClient";
import type {
    SuscriptionResponseDto,
    SuscriptionRequestDto,
} from "./domain";
import type {
    Suscription,
    CreateSuscriptionRequest,
    UpdateSuscriptionRequest,
    DeleteSuscriptionRequest,
} from "./types";

class SuscriptionRepository {
    async getByName(name: string): Promise<Suscription | null> {
        const response = await httpClient.get<SuscriptionResponseDto | null>(
            `/suscription/name/${name}`,
        );
        return response.data ? this.toSuscription(response.data) : null;
    }

    async delete(request: DeleteSuscriptionRequest): Promise<boolean> {
        const response = await httpClient.delete<boolean>(
            `/suscription/${request.id}`,
        );
        return response.status === 200;
    }

    async getById(id: number): Promise<Suscription | null> {
        const response = await httpClient.get<SuscriptionResponseDto | null>(
            `/suscription/${id}`,
        );
        return response.data ? this.toSuscription(response.data) : null;
    }

    async getAll(): Promise<Suscription[]> {
        const response = await httpClient.get<SuscriptionResponseDto[]>(
            "/suscription/all/",
        );
        return response.data.map((item) => this.toSuscription(item));
    }

    async create(request: CreateSuscriptionRequest): Promise<Suscription> {
        const response = await httpClient.post<SuscriptionResponseDto>(
            "/suscription",
            this.toSuscriptionRequest(request),
        );
        return this.toSuscription(response.data);
    }

    async update(request: UpdateSuscriptionRequest): Promise<Suscription> {
        const response = await httpClient.put<SuscriptionResponseDto>(
            `/suscription/${request.id}/`,
            this.toSuscriptionRequest(request),
        );
        return this.toSuscription(response.data);
    }

    private toSuscription(dto: SuscriptionResponseDto): Suscription {
        return {
            id: dto.id,
            name: dto.name,
            amount: Number(dto.amount),
            frequency_days: Number(dto.frequency_days),
            family_id: dto.family_id,
        };
    }

    private toSuscriptionRequest(
        request: CreateSuscriptionRequest,
    ): SuscriptionRequestDto {
        return {
            name: request.name,
            amount: request.amount,
            frequency_days: request.frequency_days,
        };
    }
}

export default SuscriptionRepository;
