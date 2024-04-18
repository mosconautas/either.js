import { Callback } from "@mosconautas/types";
import { Either, ILeft, IRight } from "./either";
import { EitherBase } from "./either.base";
import { left } from "./left";

export class Right<L, R> extends EitherBase<L, R> implements IRight<L, R> {
    public declare readonly value: R;

    constructor(value: R) {
        super(value);
    }

    public isLeft(): this is ILeft<L, R> {
        return false;
    }

    public isRight(): this is IRight<L, R> {
        return true;
    }

    public map<T>(fn: Callback<R, T>): Either<L, T> {
        return this.isRight() ? right(fn(this.value)) : left((this as ILeft<L, T>).value);
    }

    public chain<T>(fn: Callback<R, Either<L, T>>): Either<L, T> {
        return this.isRight() ? fn(this.value) : left((this as ILeft<L, T>).value);
    }
}

export function right<L>(): Right<L, void>;
export function right<L, R>(value: R): Right<L, R>;
export function right<L, R>(value?: R): Right<L, R | void> {
    return new Right<L, R | void>(value);
}
