import { Callback } from "@mosconautas/types";
import { Either, IEither, ILeft, IRight } from "./either";
import { left } from "./left";
import { right } from "./right";

export abstract class EitherBase<L, R> implements IEither<L, R> {
    public readonly value: L | R;

    constructor(value: L | R) {
        this.value = value;
    }

    public abstract isLeft(): this is ILeft<L, R>;
    public abstract isRight(): this is IRight<L, R>;

    public map<T>(fn: Callback<R, T>): Either<L, T> {
        return this.isRight() ? right(fn(this.value)) : left(this.value as L);
    }

    public chain<T>(fn: Callback<R, Either<L, T>>): Either<L, T> {
        return this.isRight() ? fn(this.value) : left(this.value as L);
    }

    public fold<T>({ left, right }: { left: Callback<L, T>; right: Callback<R, T> }): T {
        return this.isLeft() ? left(this.value) : right(this.value as R);
    }

    public unwrap(): R {
        return this.value as R;
    }

    public unwrapOr(defaultValue: R): R {
        return this.isRight() ? this.value : defaultValue;
    }

    public unwrapOrElse(fn: Callback<L, R>): R {
        return this.isRight() ? this.value : fn(this.value as L);
    }
}
