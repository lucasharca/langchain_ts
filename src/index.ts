import { createServer } from './server.ts';

const app = createServer()

await app.listen({port: 3000})

// app.inject({
//     method: 'POST',
//     url: '/chat',
//     body: {
//         question: 'What is rate limit?'
//     }
// }).then((response) => {
//     console.log("Response status", response.statusCode)
//     console.log("Response status", response.body)
// })