import { getRamdomUser } from "../../Utility/api";

const GetRandomContact = async (props) => {
    const user = await getRamdomUser();   
    return props.handleAddRandomContact({
        name: user.name.first + " " + user.name.last,
        email: user.email,
        phone: user.phone
    }); 
}


const AddRandomContact = (props)=> {        
    return (
        <div>
            <button 
            className="btn btn-success form-control"
            onClick={() => GetRandomContact(props)}
            >
                Add Random Contact
                </button>
        </div>
    );
}
export default AddRandomContact;