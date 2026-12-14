export async function getProductsHandler(request, reply) {
    const query = new URLSearchParams(request.query).toString();
    const url = `${process.env.API_URL}/api/products?${query}`;

    let response;

    try {
        response = await fetch(url);
    }
    catch (error) {
        reply.status(502); // bad gateway
        throw new Error('external API request failed');
    }

    if (!response.ok) {
        reply.status(502); // bad gateway
        throw new Error('external API returned error');
    }

    return response.json();
}
