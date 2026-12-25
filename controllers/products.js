const getAllProductsStatic = async (req, res) => {
  throw new Error("Testing async errors");
  res.status(200).json({ msg: "Get a single product" });
};

const getAllProducts = async (req, res) => {
  res.status(200).json({ msg: "Get all products from the database" });
};

module.exports = { getAllProductsStatic, getAllProducts };
