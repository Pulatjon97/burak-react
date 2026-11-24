//@ts-nocheck
import def from "ajv/dist/vocabularies/discriminator"; // Brings a module or named value into this file so the code can use it.
import React, { Component } from "react"; // Brings a module or named value into this file so the code can use it.

class Test extends Component { // Defines test, a named data shape or group of allowed values.
  constructor(props) { // Continues the current program step.
    super(props); // Continues the current program step.
    this.state = { // Sets the value used by the following code.
      brand: "Ford", // Sets brand to "Ford".
      model: "Mustang", // Sets model to "Mustang".
      color: "red", // Sets the text color. Its value comes from "red".
      year: 1964, // Sets year to 1964.
    }; // Closes the current function, condition, or object.
  } // Closes the current function, condition, or object.
  changeDetail = () => { // Sets the value used by the following code.
    this.setState({ // Updates React state so the screen can redraw with the new value.
      color: "blue", // Sets the text color. Its value comes from "blue".
      brand: "Tesla", // Sets brand to "Tesla".
      model: "Model S", // Sets model to "Model S".
      year: 2026, // Sets year to 2026.
    }); // Closes the current block and finishes the surrounding call.
  }; // Closes the current function, condition, or object.

  componentDidMount() { // Continues the current program step.
    console.log("componentDidMount"); // Writes a diagnostic message to the developer console.
    //runs after first render => retrieve data from the backend server
  } // Closes the current function, condition, or object.

  componentWillUnmount() { // Continues the current program step.
        console.log("componentWillUnmount"); // Writes a diagnostic message to the developer console.
//runs before component unmount
  } // Closes the current function, condition, or object.

  componentDidUpdate() { // Continues the current program step.
            console.log("componentDidUpdate"); // Writes a diagnostic message to the developer console.
//runs after updating occurs
  } // Closes the current function, condition, or object.
  render() { // Continues the current program step.
    return ( // Sends this value back to the function caller.
      <div /* Groups page content. */>
        {/* Ford/Mustang details are hidden for now. // Continues the current program step.
        <h1>My {this.state.brand}</h1> // Continues the current program step.
        <p> // Continues the current program step.
          Color: {this.state.color} - Model: {this.state.model} from{" "} // Sets color to {this.state.color} - Model: {this.state.mo.
          {this.state.year}. // Continues the current program step.
        </p> // Continues the current program step.
        <button type="button" onClick={this.changeDetail}> // Sets the value used by the following code.
          Change Detail // Displays “Change Detail” as page text.
        </button> // Continues the current program step.
        */}
      </div /* Closes div after its child content. */>
    ); // Closes the current expression or group.
  } // Closes the current function, condition, or object.
} // Closes the current function, condition, or object.

export default Test; // Makes this the main value other files receive when they import this file.
