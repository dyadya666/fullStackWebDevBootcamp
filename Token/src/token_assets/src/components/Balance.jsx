import React, { useState } from "react";
import { Principal } from "@dfinity/principal";
import { token } from "../../../declarations/token";

function Balance() {
  const [inputValue, setInputValue] = useState("");
  const [balanceResult, setBalance] = useState("");
  const [symbol, setSymbol] = useState("");
  const [isHidden, setIsHidden] = useState(true);

  React.useEffect(() => {
    async function fetchSymbol() {
      const fetchedSymbol = await token.getSymbol();
      setSymbol(fetchedSymbol);
    }
    fetchSymbol();
  }, []);

  async function handleClick() {
    console.log("Balance Button Clicked");
    const principal = Principal.fromText(inputValue);
    const balance = await token.balanceOf(principal);
    setBalance(balance.toLocaleString());
    setIsHidden(false);
    console.log(`Balance for ${principal}: ${balance}`);
  }


  return (
    <div className="window white">
      <label>Check account token balance:</label>
      <p>
        <input
          id="balance-principal-id"
          type="text"
          placeholder="Enter a Principal ID"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
      </p>
      <p className="trade-buttons">
        <button
          id="btn-request-balance"
          onClick={handleClick}
        >
          Check Balance
        </button>
      </p>
      <p hidden={isHidden}>
        This account has a balance of {balanceResult || "N/A"} {symbol}.
      </p>
    </div>
  );
}

export default Balance;
