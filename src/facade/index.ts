import { IEither } from "../either";

class Test {
    constructor(private readonly _either: IEither<Error, string>) {}
}
