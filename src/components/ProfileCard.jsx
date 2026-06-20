function ProfileCard(props){
    return(
        <div className = "card">
            <h1>{props.name}</h1>
            <p><strong>Age:</strong> {props.age}</p>
            <p><strong>Role:</strong> {props.role}</p>
            <p><strong>Location:</strong> {props.location}</p>
            <p><strong>Skills:</strong> {props.skills}</p>
        </div>
    );
}
export default ProfileCard;