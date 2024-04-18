import { ILeft, IRight } from "./either";
import { EitherBase } from "./either.base";

export function left<R>(): Left<void, R>;
export function left<L, R>(value: L): Left<L, R>;
export function left<L, R>(value?: L): Left<L | void, R> {
    return new Left<L | void, R>(value);
}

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
}
