import { Fragment } from "react";

function Greeting(props) {
  return(
  <Fragment>
      
    <h1>Hello World, {props.name} {props.surname}!</h1>;
    <h2>THis text was not there originaly</h2>
  </Fragment>
  );
}

export default Greeting;
