const {
  Address,
  AuctionDetails,
  FusionOrder,
  Whitelist,
} = require("@1inch/fusion-sdk");

const auctionStart = 1673548149n;
const maker = new Address("0x00000000219ab540356cbb839cbe05303d7705fa");
const settlement = new Address("0x8273f37417da37c4a6c3995e82cf442f87a25d9c");

const order = FusionOrder.new(
  settlement,
  {
    maker,
    makerAsset: new Address("0xc02aaa39b223fe8d0a0e5c4f27ead9083c756cc2"),
    takerAsset: new Address("0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48"),
    makingAmount: 1000000000000000000n,
    takingAmount: 1420000000n,
  },
  {
    auction: new AuctionDetails({
      startTime: auctionStart,
      duration: 180n,
      initialRateBump: 50000,
      points: [{ coefficient: 20000, delay: 12 }],
    }),
    whitelist: Whitelist.new(auctionStart, [{ address: maker, allowFrom: 0n }]),
  }
);

console.log(order.build());
