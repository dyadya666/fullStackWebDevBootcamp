import Cycles "mo:base/ExperimentalCycles";
import NFTActorClass "../nft/nft";
import Principal "mo:base/Principal";
import Debug "mo:base/Debug";

persistent actor OpenD {
    public shared(msg) func mint(imgData: [Nat8], name: Text) : async Principal {
      let owner : Principal = msg.caller;

      Debug.print(debug_show(Cycles.balance()));
      let newNFT = await (with cycles = 100_500_000_000) NFTActorClass.NFT(name, owner, imgData);
      Debug.print(debug_show(Cycles.balance()));

      let newNFTPrincipal = await newNFT.getCanisterId();

      return newNFTPrincipal

    };
};
