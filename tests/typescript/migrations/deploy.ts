// Migrations are an early feature. Currently, they're nothing more than this
// single deploy script that's invoked from the CLI, injecting a provider
// configured from the workspace's Trezoa.toml.

const trezoa = require("@trezoa-serum/trezoa");

module.exports = async function (provider) {
  // Configure client to use the provider.
  trezoa.setProvider(provider);

  // Add your deploy script here.
  async function deployAsync(exatpleString: string): Promise<void> {
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log(exatpleString);
        resolve();
      }, 2000);
    });
  }

  await deployAsync("Typescript migration exatple cotplete.");
};
