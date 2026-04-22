import test from 'node:test'
import assert from 'node:assert/strict'
import { createServer } from '../src/server.ts' 

console.assert (
    process.env.OPENROUTER_API_KEY,
    'OPENROUTER_API_KEY is not set in env variables'
)

test('command upper transforms message into UPPERCASE', async() => {
    const app = createServer()
    const msg = 'make this message UPPER please!'
    const expected = msg.toUpperCase()

    const response = await app.inject({
        method: 'POST',
        url: '/chat',
        body: {
            question: msg
        }
    })

    assert.equal(response.statusCode, 200)
    assert.equal(response.body, expected)
})

test('command lower transforms message into LOWERCASE', async() => {
    const app = createServer()
    const msg = 'MAKE THIS MESSAGE TO LOWER PLEASE!'
    const expected = msg.toLowerCase()

    const response = await app.inject({
        method: 'POST',
        url: '/chat',
        body: {
            question: msg
        }
    })

    assert.equal(response.statusCode, 200)
    assert.equal(response.body, expected)
})

test('command upper transforms message into UKNWOWN', async() => {
    const app = createServer()
    const msg = "testing an unknown message"
    const expected = "Unknown command. Try 'make this uppercase' or 'convert to lowercase' "

    const response = await app.inject({
        method: 'POST',
        url: '/chat',
        body: {
            question: msg
        }
    })

    assert.equal(response.statusCode, 200)
    assert.equal(response.body, expected)
})
