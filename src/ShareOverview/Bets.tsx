import React, { FunctionComponent } from "react";
import Api from "../services/Api";
import Bet from "./Bet";

import styled from "styled-components";
import { useQuery } from "@tanstack/react-query";
import { Bet as BetModel } from "../models";
import { Loader } from "semantic-ui-react";
import { toEpochMs } from "../utils/date";

const BetContainer = styled.div`
  & > div {
    margin-top: 10px;
  }
`;

interface BetsProps {
  shareId: number;
}

const Bets: FunctionComponent<BetsProps> = ({ shareId }) => {
  const { data, isLoading } = useQuery(["bets", shareId], () =>
    Api.getBets(shareId)
  );

  const bets = data || [];

  if (isLoading) {
    return <Loader />;
  }

  const betsWithNew: BetModel[] = bets.concat({
    value: 0,
    share_id: shareId,
    start_date: Temporal.Now.instant().toString(),
  } as BetModel);
  return (
    <BetContainer>
      {betsWithNew
        .sort(
          (a, b) =>
            toEpochMs(b.start_date) - toEpochMs(a.start_date)
        )
        .map((bet) => (
          <Bet key={bet.id || "new"} shareId={shareId} bet={bet} />
        ))}
    </BetContainer>
  );
};

export default Bets;
