import { Client, Collection } from 'discord.js'

export class ExtendedClient extends Client {
    public slashCommands = new Collection()
    public prefixCommands = new Collection()
}
