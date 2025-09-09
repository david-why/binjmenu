import indexPage from './index.html'

const PORT = Number(process.env.PORT || 3000)

Bun.serve({
  routes: {
    '/': indexPage,
  },
  port: PORT,
})

console.log(`Server running on http://localhost:${PORT}`)
