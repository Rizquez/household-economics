import SuscriptionRepository from "./repository";
import type {
    Suscription,
    CreateSuscriptionRequest,
    UpdateSuscriptionRequest,
    DeleteSuscriptionRequest,
} from "./types";

const repository = new SuscriptionRepository();

class GetSuscriptionByName {
    execute(name: string): Promise<Suscription | null> {
        return repository.getByName(name);
    }
}

class GetSuscriptionById {
    execute(id: number): Promise<Suscription | null> {
        return repository.getById(id);
    }
}

class CreateSuscription {
    execute(request: CreateSuscriptionRequest): Promise<Suscription> {
        return repository.create(request);
    }
}

class UpdateSuscription {
    execute(request: UpdateSuscriptionRequest): Promise<Suscription> {
        return repository.update(request);
    }
}

class GetAllSuscriptions {
    execute(): Promise<Suscription[]> {
        return repository.getAll();
    }
}

class DeleteSuscription {
    execute(request: DeleteSuscriptionRequest): Promise<boolean> {
        return repository.delete(request);
    }
}

export const getSuscriptionByName = new GetSuscriptionByName();
export const getSuscriptionById = new GetSuscriptionById();
export const createSuscription = new CreateSuscription();
export const updateSuscription = new UpdateSuscription();
export const getAllSuscriptions = new GetAllSuscriptions();
export const deleteSuscription = new DeleteSuscription();
