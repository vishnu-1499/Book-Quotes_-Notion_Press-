const quoteData = require("../model/quotes");

class userController {
  createBook = async (req, res) => {
    const data = req.body;
    try {
      const create = new quoteData({ ...data });
      await create
        .save()
        .then((resp) =>
          res.send({
            status: true,
            message: "New Book Data has been Created..",
            data: resp,
          })
        )
        .catch((err) =>
          res.send({ status: false, message: "Failed to Create a Data", err })
        );
    } catch (error) {
      console.log("error---", error);
      res.send({ status: false, message: "Internal Error.." });
    }
  };

  like = async (req, res) => {
    try {
      await quoteData
        .findByIdAndUpdate(
          { _id: req.params.id },
          { $inc: { likes: 1 } },
          { new: true }
        )
        .then((resp) =>
          res.send({ status: true, message: "Updated", data: resp })
        )
        .catch((err) => res.send({ status: false, message: "failed", err }));
    } catch (error) {
      console.log("error---", error);
      res.send({ status: false, message: "Internal Error.." });
    }
  };

  getData = async (req, res) => {
    const { limit, skip } = req.params;
    try {
      const totalLimit = Math.min(parseInt(limit) || 50, 200);
      const totalSkip = parseInt(skip) || 0;
      await quoteData
        .find()
        .sort({ createdAt: -1 })
        .skip(totalSkip)
        .limit(totalLimit)
        .then((resp) =>
          res.send({ status: true, message: "Overall Data", data: resp })
        )
        .catch((err) =>
          res.send({ status: false, message: "cannot get the data", err })
        );
    } catch (error) {
      console.log("error---", error);
      res.send({ status: false, message: "Internal Error.." });
    }
  };
}

module.exports = new userController();
