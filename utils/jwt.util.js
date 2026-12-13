import jwt from 'jsonwebtoken';

export function signToken(payload, secret) {
    return jwt.sign(payload, secret, {expiresIn: '15m'});
}

export function verifyToken(token, secret, nowInSeconds) {
    return jwt.verify(token, secret, {clockTimestamp: nowInSeconds});
}