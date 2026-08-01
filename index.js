import { StreamerbotClient } from '@streamerbot/client';
import config from './config.json' with {type: 'json'}
import express from 'express';
// import { WebSocketServer } from 'ws';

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

// setup ngrok to forward ur stuff through a gateway, then serve that way

app.listen(3000);

const sbotClient = new StreamerbotClient({
    host: localip,
    // port: port,
    endpoint: '/',
    logLevel: 'debug',
    scheme: 'wss',
    onConnect: (data) => {
        console.log("heres some bullshit", data)
    }
});

sbotClient.on('Twitch.ChatMessage', (data) => {
    console.log('Twitch Chat Message Received!', data);
});


// const response = await sbotClient.doAction('9c6203fd-363f-4834-983e-b10423c568ea');