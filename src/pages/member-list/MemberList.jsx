import React, { Component } from "react";
import Api from "../../services/Api";
import styled from "styled-components";
import "./MemberList.print.css";
import { StationWithMembers } from "./StationWithMembers";

const Container = styled.div`
  padding: 20px;
`;

class MemberList extends Component {
  constructor(props) {
    super(props);
    this.state = {
      members: []
    };
  }

  componentDidMount() {
    Api.getMembers({ active: true }).then(({ members }) =>
      this.setState({ members })
    );
  }

  render() {
    const { members } = this.state;
    const byStation = Object.groupBy(members, (member) => member.station_name);

    const stations = Object.entries(byStation).map(([key, value]) => (
      <StationWithMembers members={value} station={key} key={key} />
    ));

    return (
      <Container>
        {stations.toSorted((left, right) =>
          left.key.localeCompare(right.key, undefined, { sensitivity: "base" })
        )}
      </Container>
    );
  }
}

export default MemberList;
