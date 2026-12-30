import React, { Component } from "react";
import { Input, Table } from "semantic-ui-react";

import Api, { Member as MemberModel } from "../../services/Api";
import NewMember from "./NewMember";
import { Member } from "./Member";

interface ShareOption {
  value: number;
  text: string;
}

interface State {
  shares: ShareOption[];
  members: MemberModel[];
  nameFilter: string;
}

class Members extends Component<{}, State> {
  constructor(props: {}) {
    super(props);
    this.state = {
      shares: [],
      members: [],
      nameFilter: "",
    };

    this.loadShares = this.loadShares.bind(this);
    this.updateNameFilter = this.updateNameFilter.bind(this);
    this.componentDidMount = this.componentDidMount.bind(this);
  }

  async componentDidMount(): Promise<void> {
    await this.loadShares();
    await this.loadMembers();
  }

  async loadMembers(): Promise<void> {
    const membersResponse = await Api.getMembers();

    this.setState({
      members: membersResponse.toSorted((left, right) =>
        (left.name ?? "").localeCompare(right.name ?? "")
      ),
    });
  }

  async loadShares(): Promise<void> {
    const shares = await Api.getShares();
    const shareValues = shares.map((share) => ({
      value: share.id,
      text: share.name,
    }));

    this.setState({ shares: shareValues });
  }

  updateNameFilter(event: React.ChangeEvent<HTMLInputElement>): void {
    this.setState({ nameFilter: event.target.value });
  }

  render() {
    const { members, shares, nameFilter } = this.state;
    const matchNameIgnoreCase = (member: MemberModel) =>
      member.name &&
      member.name.toLowerCase().indexOf(nameFilter.toLowerCase()) !== -1;
    const filteredMembers = members.filter(matchNameIgnoreCase);

    return (
      <div>
        <div className="spaced">
          <Input
            value={this.state.nameFilter}
            onChange={this.updateNameFilter}
            placeholder="Filter..."
          />
        </div>
        <Table>
          <Table.Header>
            <Table.Row>
              <Table.HeaderCell>Name</Table.HeaderCell>
              <Table.HeaderCell>E-Mail</Table.HeaderCell>
              <Table.HeaderCell>Telefon</Table.HeaderCell>
              <Table.HeaderCell>Anteil</Table.HeaderCell>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            {filteredMembers.map((member) => (
              <Member
                member={member}
                key={member.id}
                shares={shares}
                onChange={() => {
                  this.loadShares();
                  this.loadMembers();
                }}
              />
            ))}
          </Table.Body>
          <Table.Footer>
            <NewMember onSave={this.componentDidMount} />
          </Table.Footer>
        </Table>
      </div>
    );
  }
}

export default Members;
