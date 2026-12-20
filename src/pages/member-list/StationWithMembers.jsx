import styled from "styled-components";
import React, { Fragment } from "react";
import { Table } from "semantic-ui-react";
import { TableHeader } from "./TableHeader";
import { Member } from "./Member";

const ShareHeader = styled.h2`
  :not(:first-of-type) {
    margin-top: 2em !important;
  }
  @media print {
    :not(:first-of-type) {
      margin-top: 0;
      page-break-before: always;
    }
  }
`;

export function StationWithMembers({ members, station }) {
  const grouped = Object.values(
    Object.groupBy(members, (member) => member.share_id)
  ).toSorted((left, right) =>
    (left[0].join_date ?? "").localeCompare(right[0].join_date ?? "")
  );
  const withColor = grouped.flatMap((group, index) =>
    group.map((member) => ({ ...member, stationIndex: index }))
  );
  return (
    <Fragment>
      <ShareHeader>
        {station} ({grouped.length} Anteile)
      </ShareHeader>
      <Table>
        <TableHeader />
        <Table.Body>
          {withColor.map(member => (
            <Member
              key={member.id}
              member={member}
              stationIndex={member.stationIndex}
            />
          ))}
        </Table.Body>
      </Table>
    </Fragment>
  );
}
