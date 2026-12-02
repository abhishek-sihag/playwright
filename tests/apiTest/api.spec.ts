import { test, expect } from '../../fixtures/ApiFixtures';
import * as schema from '../../schemas/product.json';
import { SchemaValidation } from '../../helpers/SchemaValidation';

//For schema validation
const schemaValidation = new SchemaValidation();

test.describe('API Automation', () => {
    test('API get Method [API_001]', async ({ getApiRes }) => {
        const json = getApiRes;
        const isValid = schemaValidation.validateSchema(schema, json);
        expect(isValid).toBe(true);
        console.log(json.id);
        expect(json.id).toBe(1);
    });

    test('Path param [API_002]', async ({apiContext}) => {
        const product = 1;
        const res = await apiContext.get(`https://fakestoreapi.com/products/${product}`);
        expect(res.status()).toBe(200);
        const body = await res.json();
        expect(body.id).toEqual(1);
    });

    test('Query param [API_003]', async ({apiContext}) => {
        const res = await apiContext.get('https://reqres.in/api/users', 
            {
                params: {
                    page: 1
                }
            }
        );
        expect(res.status()).toBe(200);
        const body = await res.json();
        expect(body.data[0].id).toEqual(1);
    });

    test('API getAll Method [API_004]', async ({ getAll }) => {
        const json = getAll[3];
        console.log(json.title);
        expect(json.title).toEqual('Mens Casual Slim Fit');
    });

    test('Add new product [API_005]', async({ postProduct }) => {
        const code = postProduct;
        console.log(code);
        expect(code).toBe(201);
    });
});