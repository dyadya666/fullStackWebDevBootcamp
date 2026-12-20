import Principal "mo:base/Principal";
import HashMap "mo:base/HashMap";
import Debug "mo:base/Debug";
import Iter "mo:base/Iter";

persistent actor Token {
    let owner : Principal = Principal.fromText("ciipr-4nc5p-sajwb-ayqi6-b627d-awzct-wzhnh-psivo-zshnj-7iyhm-7qe");
    let totalSupply : Nat = 1000000000000000;
    let symbol : Text = "CHP";

    private var balanceEntries : [(Principal, Nat)] = [];
    private transient var balances = HashMap.HashMap<Principal, Nat>(1, Principal.equal, Principal.hash);
    if (balances.size() < 1) {
        balances.put(owner, totalSupply);
    };
    
    public query func balanceOf(who: Principal) : async Nat {

    let balance : Nat = switch (balances.get(who)) {
      case null 0;
      case (?result) result;
    };

    return balance;
  };

  public query func getSymbol() : async Text {
    return symbol;
  };

  public shared(msg) func payOut() : async Text {
    let caller = msg.caller;
    Debug.print(debug_show(caller));
    if (balances.get(caller) == null) {
        let amount = 10000;
        balances.put(caller, amount);
      return "Payed Out";
    } else {
      return "Already Claimed"
    }
  };
};