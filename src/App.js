import React, { useState } from "react";
import "./App.css";

const MULT = { 0: 0, 1: 1.27, 2: 2.53, 3: 3.8 };
const TARGET_PROFIT = 70;

function App() {
  const [rounds, setRounds] = useState([]);

  const netLoss = rounds.reduce((acc, r) => acc + r.bet - r.winnings, 0);
  const nextBet = Math.ceil((Math.max(netLoss, 0) + TARGET_PROFIT) / (MULT[2] - 1));
  const totalWagered = rounds.reduce((acc, r) => acc + r.bet, 0);
  const totalWinnings = rounds.reduce((acc, r) => acc + r.winnings, 0);
  const pl = Math.round((totalWinnings - totalWagered) * 100) / 100;

  const recordResult = (hits) => {
    const winnings = Math.round(nextBet * MULT[hits] * 100) / 100;
    setRounds((prev) => [...prev, { bet: nextBet, result: hits, winnings }]);
  };

  return (
    <div className="App">
      <header>
        <h1>Keno 3 Number</h1>
        <p className="subtitle">Pick 3 numbers, play 1 of 3</p>
      </header>

      <div className="payout-grid">
        {[0, 1, 2, 3].map((h) => (
          <div key={h} className="payout-card">
            <div className="payout-hits">{h} / 3</div>
            <div className="payout-mult">{MULT[h]}x</div>
          </div>
        ))}
      </div>

      <div className="current-section">
        <div className="bet-display">
          <span>Next Bet</span>
          <strong>{nextBet}</strong>
        </div>
        <div className="stats-row">
          <div>
            <span>Net Loss</span>
            <strong className={netLoss > 0 ? "loss" : "neutral"}>
              {netLoss > 0 ? netLoss : 0}
            </strong>
          </div>
          <div>
            <span>Wagered</span>
            <strong>{totalWagered}</strong>
          </div>
          <div>
            <span>Won</span>
            <strong>{totalWinnings}</strong>
          </div>
          <div>
            <span>P/L</span>
            <strong className={pl >= 0 ? "profit" : "loss"}>
              {pl >= 0 ? "+" : ""}{pl}
            </strong>
          </div>
        </div>
      </div>

      <div className="projections">
        <div className="projections-title">If you hit:</div>
        <div className="projections-grid">
          {[0, 1, 2, 3].map((hits) => {
            const win = Math.round(nextBet * MULT[hits] * 100) / 100;
            const newNet = netLoss + nextBet - win;
            const profit = -newNet;
            return (
              <div key={hits} className={`proj-item ${hits >= 2 ? "proj-win" : ""}`}>
                <div className="proj-hits">{hits}/3</div>
                <div className="proj-win-amt">Win: {win}</div>
                <div className={`proj-profit ${profit >= 0 ? "profit" : "loss"}`}>
                  {profit >= 0 ? "+" : ""}{Math.round(profit * 100) / 100}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="result-buttons">
        <span>Draw result:</span>
        {[0, 1, 2, 3].map((hits) => (
          <button
            key={hits}
            className={`result-btn result-btn-${hits}`}
            onClick={() => recordResult(hits)}
          >
            {hits} / 3
          </button>
        ))}
      </div>

      {rounds.length > 0 && (
        <>
          <div className="actions">
            <button className="link-btn" onClick={() => setRounds((prev) => prev.slice(0, -1))}>
              Undo last
            </button>
            <button className="link-btn" onClick={() => setRounds([])}>
              Reset all
            </button>
          </div>

          <h3>Round History ({rounds.length} rounds)</h3>
          <table className="history-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Bet</th>
                <th>Result</th>
                <th>Winnings</th>
                <th>Net P/L</th>
              </tr>
            </thead>
            <tbody>
              {(() => {
                let runningPL = 0;
                return rounds.map((r, i) => {
                  runningPL += r.winnings - r.bet;
                  const rpl = Math.round(runningPL * 100) / 100;
                  return (
                    <tr key={i} className={r.result >= 2 ? "row-win" : ""}>
                      <td>{i + 1}</td>
                      <td className="bet-cell">{r.bet}</td>
                      <td>{r.result} / 3</td>
                      <td>{r.winnings}</td>
                      <td className={rpl >= 0 ? "profit-cell" : "loss-cell"}>
                        {rpl >= 0 ? "+" : ""}{rpl}
                      </td>
                    </tr>
                  );
                });
              })()}
            </tbody>
          </table>
        </>
      )}
    </div>
  );
}

export default App;
