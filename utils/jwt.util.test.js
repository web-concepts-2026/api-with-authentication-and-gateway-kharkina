import {signToken, verifyToken} from "./jwt.util.js";

describe('jwt util', () => {
    //arrange
    const secret = "test-secret";
    const now = Math.floor(Date.now() / 1000);

    it('should return payload for valid token', () => {
        //arrange
        const token = signToken({login: 'anastasiia'}, secret);

        //act
        const res = verifyToken(token, secret, now);

        //assert
        expect(res.login).toBe('anastasiia');
        expect(res.iat).toBeDefined();
        expect(res.exp).toBeDefined();
    });

    it('should throw when secret is wrong', () => {
        const token = signToken({login: 'anastasiia'}, secret);

        expect(() => verifyToken(token, 'wrong-secret', now)).toThrow();
    });

    it('should throw when token was changed', () => {
        const token = signToken({login: 'anastasiia'}, secret);

        expect(() => verifyToken(token + 'x', secret, now)).toThrow();
    });

    it('should throw when token is expired', () => {
        const token = signToken({login: 'anastasiia'}, secret);
        const inOneHour = now + 60 * 60;

        expect(() => verifyToken(token, secret, inOneHour)).toThrow();
    });

    it('should throw when token is badly formed', () => {
        expect(() => verifyToken('not-token', secret, now)).toThrow();
    });

})

