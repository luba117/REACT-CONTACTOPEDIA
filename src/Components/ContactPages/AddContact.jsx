import React from "react";

class AddContact extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      errorMessssage: undefined,
      successMessage: undefined,
    };
  }

  handleAddContactFormSubmit = (e) => {
    e.preventDefault();
    const name = e.target.elements.contactName.value.trim();
    const email = e.target.elements.contactEmail.value.trim();
    const phone = e.target.elements.contactPhone.value.trim();
    const id = e.target.elements.contactId.value.trim();

    const contact = {
      name,
      email,
      phone,
      ...(this.props.isUpdating && { id: parseInt(id) }),
    };

    const response = this.props.isUpdating
      ? this.props.handleUpdateContact(contact)
      : this.props.handleAddContact(contact);

    if (response.status === "failure") {
      this.setState(() => ({
        errorMessssage: response.message,
        successMessage: undefined,
      }));
    } else {
      this.setState(() => ({
        successMessage: response.message,
        errorMessssage: undefined,
      }));
      document.querySelector(".contact-form").reset();
    }
  };

  render() {
    return (
      <div className="border row text-white p-2">
        <form
          onSubmit={this.handleAddContactFormSubmit}
          className="contact-form"
        >
          <input
            type="hidden"
            name="contactId"
            value={this.props.isUpdating ? this.props.selectedContact.id : ""}
          />
          <div className="row p-2">
            <div className="col-12 text-white">
              {this.props.isUpdating ? "Updated Contact" : "Add a new Contact"}
            </div>
            <div className="col-12 col-md-4 p-1">
              <input
                type="text"
                className="form-control form-control-sm"
                placeholder="Enter Name"
                name="contactName"
                defaultValue={
                  this.props.isUpdating && this.props.selectedContact
                    ? this.props.selectedContact.name
                    : ""
                }
              />
            </div>
            <div className="col-12 col-md-4 p-1 ">
              <input
                type="text"
                className="form-control form-control-sm"
                placeholder="Enter Email"
                name="contactEmail"
                defaultValue={
                  this.props.isUpdating && this.props.selectedContact
                    ? this.props.selectedContact.email
                    : ""
                }
              />
            </div>
            <div className="col-12 col-md-4 p-1">
              <input
                type="text"
                className="form-control form-control-sm"
                placeholder="Enter Phone"
                name="contactPhone"
                defaultValue={
                  this.props.isUpdating && this.props.selectedContact
                    ? this.props.selectedContact.phone
                    : ""
                }
              />
            </div>
            {this.state.errorMessssage && (
              <div className="col-12 text-center text-danger">
                {this.state.errorMessssage}
              </div>
            )}
            {this.state.successMessage && (
              <div className="col-12 text-center text-success">
                {this.state.successMessage}
              </div>
            )}
            <div
              className={`"col-12 p-1 ${
                this.props.isUpdating
                  ? "col-md-4 offset-md-2"
                  : "col-md-6 offset-md-3"
              } "`}
            >
              <button className="btn btn-primary form-control form-control-sm">
                {this.props.isUpdating ? "Update" : "Create"}
              </button>
            </div>
            <div className="col-12 col-md-4 p-1">
              {this.props.isUpdating && (
                <button
                  className="btn btn-secondary form-control btn-sml"
                  onClick={this.props.cancelUpdateClick}
                >
                  Cancel
                </button>
              )}
            </div>
          </div>
        </form>
      </div>
    );
  }
}
export default AddContact;
