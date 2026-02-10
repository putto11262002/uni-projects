import http from "http"
import  bootstrapApp from "./app"
import config from "./config"

async function bootstrapServer (){
    const app = await bootstrapApp();
    const server = http.createServer(app)
    server.listen(config.port, () => console.log(`Server running on port ${config.port}`))
}

export default bootstrapServer;