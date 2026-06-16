function checkData(req, res, next) {
  let body = req.body;

  let valid =
    typeof body.ID === "number" &&
    typeof body.Name === "string" &&
    typeof body.Rating === "number" &&
    typeof body.Description === "string" &&
    typeof body.Genre === "string" &&
    Array.isArray(body.Cast);

  if (!valid) {
    return res.status(400).send({
      message: "bad request. some data is incorrect."
    });
  }

  next();
}

module.exports = checkData;