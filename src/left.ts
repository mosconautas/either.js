import { Callback } from "@mosconautas/types";
import { Either, ILeft, IRight } from "./either";
import { EitherBase } from "./either.base";
import { right } from "./right";

export class Left<L, R> extends EitherBase<L, R> implements ILeft<L, R> {
    public declare readonly value: L;

    constructor(value: L) {
        super(value);
    }

    public isLeft(): this is ILeft<L, R> {
        return true;
    }

    public isRight(): this is IRight<L, R> {
        return false;
    }

    public map<T>(fn: Callback<R, T>): Either<L, T> {
        return this.isRight() ? right(fn(this.value)) : left(this.value as L);
    }

    public chain<T>(fn: Callback<R, Either<L, T>>): Either<L, T> {
        return this.isRight() ? fn(this.value) : left(this.value as L);
    }
}

export function left<R>(): Left<void, R>;
export function left<L, R>(value: L): Left<L, R>;
export function left<L, R>(value?: L): Left<L | void, R> {
    return new Left<L | void, R>(value);
}
