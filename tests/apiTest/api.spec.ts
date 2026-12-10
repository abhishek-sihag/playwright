import { test, expect } from '../../src/fixtures/ApiFixtures';
import * as schema from '../../src/schemas/product.json';
import { SchemaValidation } from '../../src/helpers/SchemaValidation';

//For schema validation
const schemaValidation = new SchemaValidation();

test.describe('API Automation', () => {
    test('API get Method [API_001]', async ({ fakeApi }) => {
        const { res, body } = await fakeApi.getAll();
        expect(res.status()).toBe(200);
        const isValid = schemaValidation.validateSchema(schema, res.json());
        expect(isValid).toBe(true);
        expect(body[0].id).toBe(1);
        expect(body[0].title).toBeTruthy();
    });

    test('Path param [API_002]', async ({fakeApi}) => {
        const { body: list } = await fakeApi.getAll();
        const id = list[0].id;

        const { res, body } = await fakeApi.getById(id);
        expect(res.status()).toBe(200);
        expect(body.id).toBe(id);
    });

    test('Query param [API_003]', async ({fakeApi}) => {
        const {res, body} = await fakeApi.getAll( 
            {
                page: 2,
                limit: 5
            }
        );
        expect(res.status()).toBe(200);
        expect(body[0].category.length).toBeGreaterThan(1);
    });

    test('API getAll Method [API_004]', async ({ fakeApi }) => {
        const {res, body} = await fakeApi.getAll();
        expect(res.ok()).toBeTruthy();
        expect(body[0].category.length).toBeGreaterThan(1);
    });

    test('Add new product [API_005]', async({ fakeApi }) => {
        const { res, body } = await fakeApi.create({
                "title": "MyProd",
                "price": 0.12,
                "description": "string",
                "category": "string",
                "image": "http://example.com/asd"
            });
        const statusCode = res.status;
        console.log(statusCode);
        expect(res.status()).toBe(201);
        expect(body.id).toBeDefined();
        expect(body.title).toBe('MyProd');
    });
});