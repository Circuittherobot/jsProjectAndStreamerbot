import { StreamerbotClient } from '@streamerbot/client';
import config from './config.json' with {type: 'json'}
import express from 'express';

import path from 'path'
import {fileURLToPath} from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// const express = require('express')
const app = express()

const localip = config.localip
const port = config.port

app.get('/', function (req, res) {
    console.log("client connected")
    res.sendFile(__dirname + '/public/page.html');
});

app.listen(3000);

const client = new StreamerbotClient({
    host: localip,
    port: port
});

client.on('Twitch.ChatMessage', (data) => {
    console.log('Twitch Chat Message Received!', data);
});


// const response = await client.doAction('9c6203fd-363f-4834-983e-b10423c568ea');