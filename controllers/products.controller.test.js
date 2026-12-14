import {getProductsHandler} from "./products.controller.js";

describe('Product Controller', () => {
    describe('getProductsHandler', () => {
        const requestMock = {
            query: {
                page: '1',
                limit: '11'
            },
        };

        const replyMock = {
            status: jest.fn()
        };

        let fetchSpy;
        let originalEnv;

        beforeAll(() => {
            originalEnv = process.env;
        });

        afterAll(() => {
            process.env = originalEnv;
        });

        beforeEach(() => {
            process.env.API_URL = 'http://test-api';
            fetchSpy = jest.spyOn(globalThis, 'fetch');
        });

        afterEach(() => {
            jest.restoreAllMocks();
            jest.clearAllMocks();
        });

        it('should return data from external API', async () => {
            const dataMock = {id: 1};
            fetchSpy.mockResolvedValueOnce({
                ok: true,
                json: () => dataMock
            });

            const res = await getProductsHandler(requestMock, replyMock);

            expect(res).toEqual(dataMock);
            expect(fetchSpy).toHaveBeenCalledTimes(1);
            expect(fetchSpy).toHaveBeenCalledWith('http://test-api/api/products?page=1&limit=11');
        });

        it('should throw 502 when external API returns error', async () => {
            fetchSpy.mockResolvedValueOnce({ok: false});
            await expect(getProductsHandler(requestMock, replyMock)).rejects.toThrow('external API returned error');
            expect(replyMock.status).toHaveBeenCalledTimes(1);
            expect(replyMock.status).toHaveBeenCalledWith(502);
        });

        it('should throw 502 when external API is unavailable', async () => {
            fetchSpy.mockRejectedValueOnce(new Error('network down'));

            await expect(getProductsHandler(requestMock, replyMock)).rejects.toThrow('external API request failed');
            expect(replyMock.status).toHaveBeenCalledTimes(1);
            expect(replyMock.status).toHaveBeenCalledWith(502);
        });
    });
});