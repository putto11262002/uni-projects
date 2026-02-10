import { ISpecification } from "./specification";

export interface ICreateOrder {
    purpose?: string;
    quantity?: number;
    specification: ISpecification
}