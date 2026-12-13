import {verifyToken} from '../utils/jwt.util.js';

export function validateJwt(request, reply, next) {
    const token = extractToken(request);

    if (!token) {
        reply.status(401); // unauthorized
        throw new Error('token is missing!');
    }

    try {
        const nowInSeconds = Math.floor(Date.now() / 1000);
        request.user = verifyToken(token, process.env.JWT_SECRET, nowInSeconds);
    } catch (error) {
        reply.status(401); //unauthorized
        throw error;
    }
    next();
}

function extractToken(request) {
    try {
        const authHeader = request.headers.authorization;

        if (!authHeader) {
            return null;
        }

        const [scheme, token] = authHeader.split(' ');

        if (scheme !== 'Bearer') {
            return null;
        }

        return token ?? null;

    } catch (error) {
        return null;
    }
}