const errorHandler = (err, req, res, next) => {
  console.log(err);
  // ! validation error
  if (err.name === "ValidationError") {
    let errKeys = {};

    Object.keys(err.errors).map((key) => {
      errKeys[key] = err.errors[key].message;
    });
    res.status(500).json({
      success: false,
      message: errKeys,
    });
  }

  // Duplicate keys
  if (err.cause?.code === 11000) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  } else {
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }


  //!db not connected
    if (err.name === "ValidationError") {
    let errKeys = {};

    Object.keys(err.errors).map((key) => {
      errKeys[key] = err.errors[key].message;
    });
    res.status(500).json({
      success: false,
      message: errKeys,
    });
  }
};
module.exports = errorHandler;