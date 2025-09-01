import * as http from "http";

import {getListEpisodes} from `./controllers/podcast-controller`;

const server = http.createServer(
  async  (req: http.IncomingMessage, res: http.ServerResponse) => {
        if(req.method === "GET"){
            await getListEpisodes(req, res);
        }
    }
)

const server = http.createServer(
    (request: http.IncomingMessage, response: http.ServerResponse) =>{});

server.listen(3333, ()=>{
    console.log("Servidor iniciado na porta 3333")
});