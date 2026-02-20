import { loadEvent } from '../types/EventLoader.js'
import { logger } from '../utils/logger.js'

export const event = loadEvent({
    type: 'clientReady',
    once: true,
    execute(client) {
        logger.debug(`Client logged in as "${client.user?.username}"`)
    },
})
