import { redisClient } from "../config/redis.config";

export class RedisStore {

    /**
     * Get value
     */
    public async get(

        key: string

    ): Promise<string | null> {

        return await redisClient.get(key);

    }

    /**
     * Set value
     */
    public async set(

        key: string,

        value: string,

        ttl?: number

    ): Promise<void> {

        if (ttl) {

            await redisClient.set(

                key,

                value,

                {

                    EX: ttl

                }

            );

            return;

        }

        await redisClient.set(

            key,

            value

        );

    }

    /**
     * Delete value
     */
    public async delete(

        key: string

    ): Promise<void> {

        await redisClient.del(key);

    }

    /**
     * Increment
     */
    public async increment(

        key: string

    ): Promise<number> {

        return await redisClient.incr(key);

    }

    /**
     * Set Expiry
     */
    public async expire(

        key: string,

        seconds: number

    ): Promise<void> {

        await redisClient.expire(

            key,

            seconds

        );

    }

    /**
     * Check existence
     */
    public async exists(

        key: string

    ): Promise<boolean> {

        return (await redisClient.exists(key)) === 1;

    }

}