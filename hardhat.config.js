

/** @type import('hardhat/config').HardhatUserConfig */
export default {
  solidity: {
    version: "0.8.20",
    settings: {
      optimizer: {
        enabled: true,
        runs: 200, // Higher runs = more optimization for runtime, lower for deployment
      },
    },
  },
  networks: {
    // Kasplex Testnet (Primary Deployment Network)
    kasplexTestnet: {
      type: 'http',
      url: "https://rpc.kasplextest.xyz",
      chainId: 167012,
      accounts: process.env.PRIVATE_KEY ? [process.env.PRIVATE_KEY] : [],
    },


  },
};