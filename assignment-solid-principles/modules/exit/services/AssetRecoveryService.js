const IAssetRecoveryService = require("../interfaces/IAssetRecoveryService");

class AssetRecoveryService extends IAssetRecoveryService {
  recoverAssets(employeeId) {
    console.log(`Assets recovered from employee ID ${employeeId}.`);
    return true;
  }
}

module.exports = AssetRecoveryService;
