import { Dropdown, Input, Table } from "semantic-ui-react";
import { Link } from "react-router-dom";
import { BetDuration } from "./BetDuration";
import React from "react";
import { debounce } from "../../utils/collections";

export function Bet({ share, stations, changeProperty }) {
  const changeNote = debounce((_, v) => {
    changeProperty(share, "note", v.value);
  }, 500);

  const changeStation = (_, values) => {
    changeProperty(share, "station_id", values.value);
  };

  stations = stations.map((station) => {
    station.value = station.id;
    station.text = station.name;
    return station;
  });

  return (
    <Table.Row warning={share.archived}>
      <Table.Cell>
        <Link to={`/share/${share.id}`}>{share.name}</Link>
      </Table.Cell>
      <Table.Cell>
        <Input defaultValue={share.note} onChange={changeNote} />
      </Table.Cell>
      <Table.Cell>
        <Dropdown
          selection
          defaultValue={share.station_id}
          options={stations}
          onChange={changeStation}
        />
      </Table.Cell>
      <Table.Cell>
        {share.bets
          ? [...share.bets]
              .sort((a, b) => b.start_date.localeCompare(a.start_date))
              .map((bet) => <BetDuration key={bet.id} bet={bet} />)
          : ""}
      </Table.Cell>
    </Table.Row>
  );
}
