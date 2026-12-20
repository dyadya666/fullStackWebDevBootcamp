import React, { useState } from "react";
import { token } from "../../../declarations/token";

function Faucet() {
  const [payoutResult, setPayoutResult] = useState("");
  const [isHidden, setIsHidden] = useState(false);
  const [symbol, setSymbol] = useState("");
  
  React.useEffect(() => {
    async function fetchSymbol() {
      const fetchedSymbol = await token.getSymbol();
      setSymbol(fetchedSymbol);
    }
    fetchSymbol();
  }, []);

  function getSymbol() {
    return symbol || "";
  }

  async function handleClick(event) {
    setIsHidden(true);
    console.log("Faucet Button Clicked");
    const result = await token.payOut();
    setPayoutResult(result);
    console.log(`Faucet payout result: ${result}`);
  }

  return (
    <div className="blue window">
      <h2>
        <span role="img" aria-label="tap emoji">
          🚰
        </span>
        Faucet
      </h2>
      <label>Get your free DAngela tokens here! Claim 10,000 {getSymbol()} coins to your account.</label>
      <p className="trade-buttons">
        <button
          id="btn-payout"
          onClick={handleClick}
          disabled={isHidden}
        >
          {payoutResult || "Claim Tokens"}
        </button>
      </p>
    </div>
  );
}

export default Faucet;
