import { useState } from "react";
import CafeInfo from "../CafeInfo/CafeInfo";
import Notification from "../Notification/Notification";
import VoteOptions from "../VoteOptions/VoteOptions";
import VoteStats from "../VoteStats/VoteStats";
import type { Votes, VoteType } from "../../types/votes";
import css from "./App.module.css";

const initialVotes: Votes = {
  good: 0,
  neutral: 0,
  bad: 0,
};

export default function App() {
  const [votes, setVotes] = useState<Votes>(initialVotes);

  const totalVotes = votes.good + votes.neutral + votes.bad;

  const handleVote = (vote: VoteType) => {
    setVotes((prevVotes) => ({
      ...prevVotes,
      [vote]: prevVotes[vote] + 1,
    }));
  };

  const handleReset = () => {
    setVotes(initialVotes);
  };

  return (
    <main className={css.app}>
      <CafeInfo />
      <VoteOptions
        onVote={handleVote}
        onReset={handleReset}
        canReset={totalVotes > 0}
      />
      {totalVotes > 0 ? (
        <VoteStats votes={votes} />
      ) : (
        <Notification message="No votes yet. Be the first to leave a review!" />
      )}
    </main>
  );
}
