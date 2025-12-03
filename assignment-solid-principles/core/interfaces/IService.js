// Acts like an interface
class IService {
  execute() {
    throw new Error("Method 'execute()' must be implemented.");
  }
}

module.exports = IService;
