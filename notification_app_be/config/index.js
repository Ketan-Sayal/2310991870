const dotenv = require("dotenv");
dotenv.config();

module.exports = {
    mongodb_uri: String(process.env.MONGODB_URI)
}