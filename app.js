const express = require('express')
const app = express()
const port = 3000

app.use(express.json());

const quotesRouter = require("./routes/quotes.route")(express);

app.use("/", quotesRouter);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})