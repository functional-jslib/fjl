import type { Unary } from 'fjl';
import type { ValidatorOptions, ValidatorResult } from 'fjl-validator';
import type { Input } from './input';

export interface InputValidationResult<T = any> {
  result: boolean;
  name?: string;
  messages?: string[];
  value?: T;
  rawValue?: T;
  obscuredValue?: string;
  filteredValue?: T;
}

export interface InputOptions<T = any> extends ValidatorOptions<T> {
  name?: string;
  required?: boolean;
  breakOnFailure?: boolean;
  valueObscured?: boolean;
  valueObscurer?: Unary<T, string>;
  filters?: Unary<T, any>[];
  validators?: Unary<T, ValidatorResult>[];
}

export interface InputMap {
  [index: string]: Input;
}

export interface InputOptionsMap {
  [index: string]: InputOptions;
}

export interface ValuesMap {
  [index: string]: any;
}

export interface InputFilterResult {
  result: boolean;
  validInputs?: { [index: string]: Input };
  invalidInputs?: { [index: string]: Input };
  validResults?: [string, InputValidationResult][];
  invalidResults?: [string, InputValidationResult][];
  messages?: { [index: string]: string[] };
}
