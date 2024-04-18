import { ILeft, IRight } from "./either";
import { EitherBase } from "./either.base";

export function right<L>(): Right<L, void>;
export function right<L, R>(value: R): Right<L, R>;
export function right<L, R>(value?: R): Right<L, R | void> {
    return new Right<L, R | void>(value);
}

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
}
