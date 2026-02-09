// Example Express integration server
const express = require("express");
const { apiMockerExpress } = require("api-mocker-pro");

const app = express();
app.use(apiMockerExpress({ mocksDir: "./mocks" }));
app.listen(3000, () => console.log("Example server on http://localhost:3000"));
