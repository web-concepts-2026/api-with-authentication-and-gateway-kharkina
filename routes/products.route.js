import {getProductsHandler} from '../controllers/products.controller.js';
import {validateJwt} from "../middleware/auth.middleware.js";

export async function productsRoute(fastify) {
    fastify.addHook('onRequest', validateJwt);
    fastify.get('/api/products', getProductsHandler);
}