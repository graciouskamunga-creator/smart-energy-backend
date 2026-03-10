const axios = require("axios");

exports.getPrediction = async (data) => {
  const response = await axios.post(
    process.env.AI_SERVICE_URL + "/predict",
    data
  );
  return response.data;
};