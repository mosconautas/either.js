import { Callback } from "@mosconautas/types";

export type Either<L, R> = ILeft<L, R> | IRight<L, R>;

export interface ILeft<L, R> extends IEither<L, R> {
    get value(): L;
}

export interface IRight<L, R> extends IEither<L, R> {
    get value(): R;
}

export interface IEither<L, R> {
    isLeft(): this is ILeft<L, R>;
    isRight(): this is IRight<L, R>;

    /**
     * @description
     * Map the value of the Either with the given function.
     */
    map<T>(fn: Callback<R, T>): Either<L, T>;

    /**
     * @description
     * Chain the value of the Either with the given function.
     */
    chain<T>(fn: Callback<R, Either<L, T>>): Either<L, T>;

    /**
     * @description
     * Fold the value of the Either with the given functions.
     */
    fold<T>(callbacks: { left: Callback<L, T>; right: Callback<R, T> }): T;

    /**
     * @description
     * Get the value of the Either or the default value.
     */
    unwrap(): R;

    /**
     * @description
     * Get the value of the Either or the default value.
     */
    unwrapOr(defaultValue: R): R;

    /**
     * @description
     * Get the value of the Either or the value returned by the function.
     */
    unwrapOrElse(fn: Callback<L, R>): R;
}
