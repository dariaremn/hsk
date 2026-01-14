import React from "react";

class Phonebook extends React.Component {
  state = {
    contacts: [],
  };

  componentDidMount() {
    const contacts = JSON.parse(localStorage.getItem("contacts"));
    if (contacts) {
      this.setState({ contacts });
    }
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevState.contacts !== this.state.contacts) {
      localStorage.setItem(
        "contacts",
        JSON.stringify(this.state.contacts)
      );
    }
  }

  addContact = () => {
    const newContact = {
      id: Date.now(),
      name: "User",
      number: "123-45-67",
    };

    this.setState({
      contacts: [...this.state.contacts, newContact],
    });
  };

  deleteContact = (id) => {
    this.setState({
      contacts: this.state.contacts.filter(c => c.id !== id),
    });
  };

  render() {
    return (
      <div>
        <button onClick={this.addContact}>Add</button>

        <ul>
          {this.state.contacts.map(c => (
            <li key={c.id}>
              {c.name} — {c.number}
              <button onClick={() => this.deleteContact(c.id)}>
                X
              </button>
            </li>
          ))}
        </ul>
      </div>
    );
  }
}

export default Phonebook;

