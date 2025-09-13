const { GetAllQuotes, GetRandomQuote, AddQuote } = require("../controllers/quotes.controller");

function quotesRouter (express) {

    const router = express.Router();

    router.get('/random/quotes', GetAllQuotes)
    router.get('/random/quotes/random', GetRandomQuote)
    router.post('/random/quotes', AddQuote)

    return router;

}

module.exports = quotesRouter;