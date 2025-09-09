import indexPage from './index.html'
import { getMenu } from './src/backend/routes'

const PORT = Number(process.env.PORT || 3000)

Bun.serve({
  routes: {
    '/': indexPage,
    '/api/menu': getMenu,
  },
  port: PORT,
})

console.log(`Server running on http://localhost:${PORT}`)
