import { ReportHandler } from 'web-vitals'; // Brings a module or named value into this file so the code can use it.

const reportWebVitals = (onPerfEntry?: ReportHandler) => { // Creates report web vitals so the next steps can use this value.
  if (onPerfEntry && onPerfEntry instanceof Function) { // Checks this condition and enters the next block when it is true.
    import('web-vitals').then(({ getCLS, getFID, getFCP, getLCP, getTTFB }) => { // Imports this module so the file can use its code.
      getCLS(onPerfEntry); // Continues the current program step.
      getFID(onPerfEntry); // Continues the current program step.
      getFCP(onPerfEntry); // Continues the current program step.
      getLCP(onPerfEntry); // Continues the current program step.
      getTTFB(onPerfEntry); // Continues the current program step.
    }); // Closes the current block and finishes the surrounding call.
  } // Closes the current function, condition, or object.
}; // Closes the current function, condition, or object.

export default reportWebVitals; // Makes this the main value other files receive when they import this file.
