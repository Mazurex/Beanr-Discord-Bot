import path from 'path'
import fs from 'fs'
import { ExtendedClient } from '../types/ExtendedClient.js'
import { __dirname } from '../utils/files.js'
import { logger } from '../utils/logger.js'
import { EventLoader } from '../types/EventLoader.js'

export async function eventLoader(
    client: ExtendedClient,
    dir: string = '../events'
) {
    let eventDir

    if (path.isAbsolute(dir)) eventDir = dir
    else eventDir = path.join(__dirname, dir)

    if (!fs.existsSync(eventDir)) {
        logger.warn('[EVENT] The event directory provided does not exist!')
        return
    }

    const eventDirContent = fs.readdirSync(eventDir)

    for (const eventDirItem of eventDirContent) {
        const eventDirItemPath = path.join(eventDir, eventDirItem)
        const eventDirItemData = fs.statSync(eventDirItemPath)

        if (eventDirItemData.isDirectory()) {
            eventLoader(client, eventDirItemPath)
            continue
        }

        if (!eventDirItem.endsWith('.js') && !eventDirItem.endsWith('.ts'))
            continue

        const { event } = (await import(eventDirItemPath)) as {
            event: EventLoader<any>
        }

        if (!event || !event.type || !event.execute) {
            logger.warn(
                `[EVENT] Event file missing required event data! (${eventDirItemPath})`
            )
            continue
        }

        const eventMethod = (event.once ? client.once : client.on).bind(client)

        eventMethod(event.type, (...args) => event.execute(client, ...args))

        logger.debug(`[EVENT] Loaded event ${event.type} ("${eventDirItem}")`)
    }
}
