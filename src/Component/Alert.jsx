function Alert(props) {
  function capitalize(word) {
    if (word == "danger") word = "Error";
    return word.charAt(0).toUpperCase() + word.slice(1);
  }
  return (
    <>
      {/* //This is very time taken to solve the problem */}

      <div style={{ height: "50px" }}>
        {props.alert && (
          <div
            className={`alert alert-${props.alert.type} alert-dismissible fade show`}
            role="alert"
          >
            <strong> {capitalize(props.alert.type)}</strong>:{" "}
            <span>{props.alert.msg}</span>
          </div>
        )}
      </div>
    </>
  );
}

export default Alert;
