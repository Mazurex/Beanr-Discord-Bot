import { GatewayIntentBits } from 'discord.js'
import { ExtendedClient } from './types/ExtendedClient.js'
import 'dotenv/config'
import { env } from './validators/env.js'
import { eventLoader } from './handlers/event.js'

const client = new ExtendedClient({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
    ],
})

eventLoader(client)

await client.login(env.BOT_TOKEN)
