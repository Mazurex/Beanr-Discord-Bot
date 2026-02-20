import { z } from 'zod'
import { logger } from '../utils/logger.js'

const envSchema = z.object({
    BOT_TOKEN: z.string(),
})

const parsedData = envSchema.safeParse(process.env)

if (!parsedData.success) {
    logger.error(z.prettifyError(parsedData.error))
    process.exit(1)
}

export const env = parsedData.data
