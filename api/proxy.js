const express = require("express");
const axios = require("axios");
const app = express();

app.use(express.json());
const PORT = 3002;

app.post("/api/proxy", async (req, res) => {
    try {
        const url = req.query.url;
        if (!url) {
            return res.status(400).json({ error: "URL faltando" });
        }   
        console.log(url)    
        console.log("Requisição proxy para");

        if (url === "https://www.txunabet.co.mz/api/v1/public/platform/security/auth/sessions/refresh") {
            console.log("Requisição de refresh token recebida");

            const { refreshToken, accessToken, ...restBody } = req.body;

            const headers = {
                "User-Agent": "Mozilla/5.0",
                "accept": "application/json",
                "authorization": accessToken ? `Bearer ${accessToken}` : undefined,
                "content-type": "application/json",
                "user-language": "pt",
                "referer": "https://www.txunabet.co.mz/"
            };

            const response = await axios.post(
                url,
                { refreshToken, ...restBody },
                { headers, timeout: 15000 }
            );

            return res.json(response.data);
        }

        if (url === "https://www.txunabet.co.mz/api/v1/public/platform/finance/billing/transaction/init/deposit") {
            const { payload, headers } = req.body;
           

            const response = await axios.post(url, payload, { headers, timeout: 15000 });

            return res.json(response.data);
        }

        // if (url === "https://api.txunabet.co.mz/api/v1/public/finance/billing/transactions") {
        //     const { params, headers } = req.body;
        //     const response = await axios.get(url, { params, headers, timeout: 15000 });
        //     console.log(response.data);
        //     return res.json(response.data);
        // }

        if (url === "https://www.txunabet.co.mz/api/v1/public/platform/finance/billing/transactions") {
            const { params_, headers } = req.body;



            // Faz requisição GET com params e headers
            const response = await axios.get(url, {
                params: params_,   // query string
                headers: headers,  // headers HTTP
            });

            return res.json(response.data);

        }




        return res.status(400).json({ error: "URL desconhecida para proxy" });
    } catch (e) {
        console.error("Erro no proxy:", e.response?.data || e.message);
        return res.status(500).json({
            error: "Erro no proxy",
            details: e.response?.data || e.message
        });
    }
});

module.exports = app;
 


// app.get("/", (req, res) => {
//     console.log("Verificação de saúde recebida");
//     res.send("OK");
// });

// app.listen(PORT, "0.0.0.0", () => {
//     console.log("Proxy Moçambique rodando na porta ", PORT);
// });


