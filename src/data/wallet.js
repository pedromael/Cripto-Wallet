export const coins = [
  {
    id: "bitcoin",
    name: "Bitcoin",
    symbol: "BTC",
    balance: 0.005,
    price: 64000,
    address: "DEMO-BTC-ADDRESS-DO-NOT-SEND",
    color: "#F7931A",
  },
  {
    id: "ethereum",
    name: "Ethereum",
    symbol: "ETH",
    balance: 0.12,
    price: 3500,
    address: "DEMO-ETH-ADDRESS-DO-NOT-SEND",
    color: "#8296F5",
  },
  {
    id: "solana",
    name: "Solana",
    symbol: "SOL",
    balance: 3.2,
    price: 160,
    address: "DEMO-SOL-ADDRESS-DO-NOT-SEND",
    color: "#9B7CF5",
  },
  {
    id: "cardano",
    name: "Cardano",
    symbol: "ADA",
    balance: 150,
    price: 0.45,
    address: "DEMO-ADA-ADDRESS-DO-NOT-SEND",
    color: "#4D8DFF",
  },
  {
    id: "xrp",
    name: "XRP",
    symbol: "XRP",
    balance: 50,
    price: 0.62,
    address: "DEMO-XRP-ADDRESS-DO-NOT-SEND",
    color: "#A8B3C5",
  },
];

export const formatCurrency = (value) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(value);

export const formatAmount = (value) =>
  new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 8,
  }).format(value);

export const portfolioValue = coins.reduce(
  (total, coin) => total + coin.balance * coin.price,
  0
);
