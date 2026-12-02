import Ajv, { AnySchema, ErrorObject } from 'ajv';
import addFormats from 'ajv-formats';

const ajv = new Ajv({allErrors : true});
addFormats(ajv);

export class SchemaValidation {
    validateSchema (schema : AnySchema, data: unknown) : boolean {
        const validate = ajv.compile(schema);
        const valid = validate(data) as boolean;
        if(valid) {
            console.log(ajv.errorsText(validate.errors));
        }
        return valid;
    }
}