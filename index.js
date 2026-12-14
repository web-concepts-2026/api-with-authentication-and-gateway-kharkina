import 'dotenv/config';
import Fastify from 'fastify';
import fastifyStatic from '@fastify/static';
import path from 'path';
import {authRoute} from './routes/auth.route.js';
import {productsRoute} from './routes/products.route.js';

const fastify = Fastify({
    logger: true
});

fastify.register(fastifyStatic, {
    root: path.resolve('public')
});

fastify.register(authRoute);
fastify.register(productsRoute);

fastify.listen({ port: process.env.PORT }, function (err, address) {
    if (err) {
        fastify.log.error(err);
        process.exit(1);
    }
});
