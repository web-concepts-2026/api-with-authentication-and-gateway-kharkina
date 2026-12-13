import {signToken} from '../utils/jwt.util.js';

export function loginHandler(request, reply) {
    const { login, password } = request.body;

    if (login !== process.env.LOGIN || password !== process.env.PASSWORD) {
        reply.status(401); //unauthorized
        throw new Error('wrong credentials!');
    }

    const token = signToken({login}, process.env.JWT_SECRET);
    return { token };
}