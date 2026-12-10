require("dotenv").config();

const {
  FusionSDK,
  NetworkEnum,
  PrivateKeyProviderConnector,
} = require("@1inch/fusion-sdk");
const { computeAddress, JsonRpcProvider } = require("ethers");

async function main() {
  const { FUSION_RPC_URL, FUSION_PRIVATE_KEY, FUSION_API_KEY } = process.env;
  if (!FUSION_RPC_URL || !FUSION_PRIVATE_KEY || !FUSION_API_KEY) {
    console.error("Set FUSION_RPC_URL, FUSION_PRIVATE_KEY, and FUSION_API_KEY.");
    process.exitCode = 1;
    return;
  }

  const provider = new JsonRpcProvider(FUSION_RPC_URL);
  const blockchainProvider = new PrivateKeyProviderConnector(FUSION_PRIVATE_KEY, {
    eth: { call: (transaction) => provider.call(transaction) },
    extend() {},
  });
  const sdk = new FusionSDK({
    url: "https://api.1inch.com/fusion",
    network: NetworkEnum.POLYGON,
    blockchainProvider,
    authKey: FUSION_API_KEY,
  });

  const order = await sdk.placeOrder({
    fromTokenAddress: "0x0d500b1d8e8ef31e21c99d1db9a6444d3adf1270", // WMATIC
    toTokenAddress: "0x2791bca1f2de4661ed88a30c99a7a9449aa84174", // USDC
    amount: "10000000000000000000", // 10 WMATIC
    walletAddress: computeAddress(FUSION_PRIVATE_KEY),
    source: "sdk",
  });
  console.log("Order hash", order.orderHash);
}

main().catch(() => {
  console.error("Could not place the Fusion order.");
  process.exitCode = 1;
});
