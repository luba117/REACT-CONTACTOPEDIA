import React, { Component } from "react";
import Header from "../../Layout/Header";
import AddRandomContact from "./AddRandomContact";
import RemoveAllContact from "./RemoveAllContact";
import AddContact from "./AddContact";
import FavoriteContacts from "./FavoriteContacts";
import GeneralContacts from "./GeneralContacts";
import Footer from "../../Layout/Footer";

class ContactIndex extends Component {
  constructor(props) {
    super(props);
    this.state = {
      contactList: [
        {
          id: 1,
          name: "John Doe",
          email: "bbbb@gmail.com",
          phone: "1234567890",
          isFavorite: true,
        },
        {
          id: 2,
          name: "Jane Smith",
          email: "dddd@gmail.com",
          phone: "0987654321",
          isFavorite: false,
        },
        {
          id: 3,
          name: "Alice Johnson",
          email: "dddd@gmail.com",
          phone: "0987654321",
          isFavorite: true,
        },
      ],
      selectedContact: undefined,
      isUpdating: false,
    };
  }

  handleAddRandomContact = (randomContact) => {
    this.setState((prevState) => {
      const lastId =
        prevState.contactList.length > 0
          ? prevState.contactList[prevState.contactList.length - 1].id
          : 0;

      const newFinalContact = {
        ...randomContact,
        id: lastId + 1,
        isFavorite: false,
      };

      return { contactList: [...prevState.contactList, newFinalContact] };
    });
  };

  handleToggleFavorite = (contact) => {
    this.setState((prevState) => ({
      contactList: prevState.contactList.map((obj) =>
        obj.id === contact.id ? { ...obj, isFavorite: !obj.isFavorite } : obj
      ),
    }));
  };
  handleDeleteContact = (contactId) => {
    this.setState((prevState) => ({
      contactList: prevState.contactList.filter((obj) => obj.id !== contactId),
    }));
  };

  handleRemoveAllContacts = () => {
    this.setState({ contactList: [] });
  };

  handleUpdateClick = (contact) => {
    this.setState({ selectedContact: contact, isUpdating: true });
  };

  handleCancelUpdate = () => {
    this.setState({ selectedContact: undefined, isUpdating: false });
  };

  // helper for validation
  validateContact = (contact, isUpdate = false) => {
    if (!contact.name?.trim()) {
      return { status: "failure", message: "Name is required" };
    }
    if (!contact.email?.trim()) {
      return { status: "failure", message: "Email is required" };
    }
    if (!contact.phone?.trim()) {
      return { status: "failure", message: "Phone is required" };
    }

    if (!isUpdate) {
      const duplicate = this.state.contactList.find(
        (c) => c.name === contact.name
      );
      if (duplicate) {
        return { status: "failure", message: "Duplicated Record!" };
      }
    }

    return { status: "success" };
  };

  handleUpdateContact = (updatedContact) => {
    const validation = this.validateContact(updatedContact, true);
    if (validation.status === "failure") return validation;
    this.setState((prevState) => ({
      contactList: prevState.contactList.map((obj) =>
        obj.id === updatedContact.id
          ? { ...obj, ...updatedContact } // preserve isFavorite
          : obj
      ),
      selectedContact: undefined,
      isUpdating: false,
    }));

    return { status: "success", message: "Contact updated successfully!" };
  };

  handleAddContact = (newContact) => {
    const validation = this.validateContact(newContact, false);
    if (validation.status === "failure") return validation;

    this.setState((prevState) => {
      const lastId =
        prevState.contactList.length > 0
          ? prevState.contactList[prevState.contactList.length - 1].id
          : 0;

      const newFinalContact = {
        ...newContact,
        id: lastId + 1,
        isFavorite: false,
      };

      return { contactList: [...prevState.contactList, newFinalContact] };
    });

    return { status: "success", message: "Contact added successfully!" };
  };

  render() {
    return (
      <div>
        <Header />
        <div className="container" style={{ minHeight: "85vh" }}>
          <div className="row py-3">
            <div className="col-4 offset-2 row">
              <AddRandomContact
                handleAddRandomContact={this.handleAddRandomContact}
              />
            </div>
            <div className="col-4 row">
              <RemoveAllContact
                handleRemoveAllContacts={this.handleRemoveAllContacts}
              />
            </div>
            <div className="row py-2">
              <div className="col-8 offset-2 row">
                <AddContact
                  selectedContact={this.state.selectedContact}
                  isUpdating={this.state.isUpdating}
                  handleAddContact={this.handleAddContact}
                  cancelUpdateClick={this.handleCancelUpdate}
                  handleUpdateContact={this.handleUpdateContact}
                />
              </div>
            </div>
            <div className="row py-2">
              <div className="col-8 offset-2 row">
                <FavoriteContacts
                  contacts={this.state.contactList.filter(
                    (u) => u.isFavorite == true
                  )}
                  favoriteClick={this.handleToggleFavorite}
                  deleteClick={this.handleDeleteContact}
                  updateClick={this.handleUpdateClick}
                />
              </div>
            </div>
            <div className="row py-2">
              <div className="col-8 offset-2 row">
                <GeneralContacts
                  contacts={this.state.contactList.filter(
                    (u) => u.isFavorite == false
                  )}
                  favoriteClick={this.handleToggleFavorite}
                  deleteClick={this.handleDeleteContact}
                  updateClick={this.handleUpdateClick}
                />
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }
}
export default ContactIndex;
