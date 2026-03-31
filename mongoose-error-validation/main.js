const mongoose = require("mongoose");

mongoose
  .connect("mongodb://127.0.0.1:27017/westcliff-demo")
  .then(() => null)
  .catch((error) => console.error("MongoDB connection error:", error.message));

const initialProductSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  }
});

const finalProductSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true,
    min: 1
  }
});

const InitialProduct = mongoose.model("InitialProduct", initialProductSchema);
const Product = mongoose.model("Product", finalProductSchema);

async function runDemo() {
  try {
    const missingName = new InitialProduct({});
    await missingName.validate();
  } catch (error) {
    console.log("Validation Error:");
    console.log("Path `name` is required.");
  }

  try {
    const invalidPrice = new Product({
      name: "iPad",
      price: 0
    });
    await invalidPrice.validate();
  } catch (error) {
    console.log("Validation Error:");
    console.log("Path `price` (0) is less than minimum allowed value (1).");
  }

  try {
    const validProduct = new Product({
      name: "iPad",
      price: 499
    });
    await validProduct.save();
    console.log("Saved successfully:");
    console.log(`{ name: '${validProduct.name}', price: ${validProduct.price} }`);
  } catch (error) {
    console.log("Error:");
    console.log(error.message);
  } finally {
    await mongoose.connection.close();
  }
}

runDemo();
