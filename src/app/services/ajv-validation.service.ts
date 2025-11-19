import { Injectable } from '@angular/core';
import Ajv, { ValidateFunction } from 'ajv';
import baseSchema from '../../assets/echarts/base/schema.json'; // base schema

@Injectable({
  providedIn: 'root',
})
export class AjvValidationService {
  private ajv: Ajv;

  constructor() {
    this.ajv = new Ajv({ allErrors: true, strict: false }); // disable strict to avoid draft warnings
 this.ajv.addSchema(baseSchema, 'base.json'); // register base schema
  }
  
  //   try {
  //     this.ajv.addSchema(baseSchema, 'baseSchema');
  //     console.log('🧱 Base schema added successfully');
  //   } catch (err) {
  //     console.warn('⚠️ Failed to add base schema:', err);
  //   }
  // }

  validate(schema: object, data: any): boolean {
    try {
      const validate: ValidateFunction = this.ajv.compile(schema);
      const valid = validate(data);

      if (!valid) {
        console.error('❌ Validation errors:', validate.errors);
      } else {
        console.log('✅ Validation passed');
      }

      return !!valid;
    } catch (err) {
      // 🚫 Prevent one schema from stopping the entire test flow
      console.error('💥 Schema compilation or validation failed:', err);
      return false;
    }
  }
}
