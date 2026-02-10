const Loadingspinner = () => {
  return (
    <center >
      <button className="btn btn-primary spinner" type="button" disabled>
        <span
          className="spinner-border spinner-border-sm"
          aria-hidden="true"
          style={{ width: "3rem", height: "3rem" }}
        ></span>
        <span role="status"><h1>Loading...</h1></span>
      </button>
    </center>
  );
};
export default Loadingspinner;
