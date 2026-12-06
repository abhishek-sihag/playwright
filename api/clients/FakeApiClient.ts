import {test as base, request, APIRequestContext, APIResponse} from '@playwright/test';
import { Product, NewProduct } from '../models/product';

export class FakeApiClient {
    constructor(private readonly api: APIRequestContext) {}
    async getById(id: number): Promise<{ res: APIResponse; body: Product }> {
        const res = await this.api.get(`/products/${id}`);
        return { res, body: (await res.json()) as Product };
    }

    async getByParams () : Promise<{res: APIResponse; body: Product}> {
        const res = await this.api.get('/products');
        return {res, body: (await res.json()) as Product};
    }

    async getAll(params?: { page?: number, limit?: number }): Promise<{ res: APIResponse; body: Product[] }> {
        const res = await this.api.get('/products', { params });
        return { res, body: (await res.json()) as Product[] };
    }

    async create (data: NewProduct) : Promise<{res: APIResponse; body: Product}> {
        const res = await this.api.post('/products', {data});
        return {res, body: (await res.json()) as Product};
    }
}