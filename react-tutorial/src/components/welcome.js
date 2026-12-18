function Welcome(props){
    return (
        <div>
            <h2>Welcome: {props.name}</h2>
            <h2>Designation: {props.designation}</h2>
            <h2>Employee Id: {props.employeeId}</h2>
        </div>
    );
}

export default Welcome;