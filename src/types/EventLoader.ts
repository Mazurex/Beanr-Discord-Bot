import { Awaitable, ClientEvents } from 'discord.js'
import { ExtendedClient } from './ExtendedClient.js'
export interface EventLoader<T extends keyof ClientEvents> {
    type: T
    once?: boolean
    execute: (
        client: ExtendedClient,
        ...args: ClientEvents[T]
    ) => Awaitable<void>
}

export function loadEvent<T extends keyof ClientEvents>(
    loader: EventLoader<T>
) {
    return loader
}
