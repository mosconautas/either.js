import { Either } from "./either";
import { left } from "./left";
import { right } from "./right";

export * from "./either";
export * from "./either.base";
export * from "./facade";
export * from "./left";
export * from "./right";

export function either<E, R>(promise: Promise<R>): Promise<Either<E, R>>;
export function either<E, R>(predicate: () => Promise<R>): Promise<Either<E, R>>;
export function either<E, R>(predicate: () => R): Either<E, R>;
export function either<E, R>(
    predicate: Promise<R> | (() => Promise<R>) | (() => R)
): Promise<Either<E, R>> | Either<E, R> {
    try {
        if (predicate instanceof Promise) {
            return predicate.then((value) => right<E, R>(value)).catch((error) => left<E, R>(error));
        }

        const value = predicate();
        if (value instanceof Promise) {
            return value.then((value) => right<E, R>(value)).catch((error) => left<E, R>(error));
        }

        return right<E, R>(value);
    } catch (error: any) {
        return left<E, R>(error);
    }
}
