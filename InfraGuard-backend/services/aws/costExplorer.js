const AWS = require("aws-sdk");
const config = require("../../utils/config.json");

// const {
//   CostExplorerClient,
//   GetCostAndUsageCommand,
// } = require("@aws-sdk/client-cost-explorer"); // CommonJS import

const ce = new AWS.CostExplorer({
  region: "ap-south-1",
  accessKeyId: config.aws_access_key,
  secretAccessKey: config.aws_secret_access_key,
});

// const configs = {
//   region: "ap-south-1",
//   accessKeyId: config.aws_access_key,
//   secretAccessKey: config.aws_secret_access_key,
// };
// const client = new CostExplorerClient(configs);

exports.getCostExplorerData = async () => {
  const params = {
    TimePeriod: {
      Start: "2023-07-01",
      End: "2023-08-11",
    },
    Granularity: "MONTHLY",
    Metrics: ["UnblendedCost"],
    GroupBy: [
      {
        Type: "DIMENSION",
        Key: "SERVICE",
      },
    ],
  };
  try {
    // const command = new GetCostAndUsageCommand(params);
    // console.log('command: ', command);
    // const response = await client.send(command);
    // return response;
    const data = await ce.getCostAndUsage(params).promise();
    return data;
  } catch (err) {
    console.log("err: ", err);
    throw err;
  }
};
