import React from 'react'; // Brings a module or named value into this file so the code can use it.
import { render } from '@testing-library/react'; // Brings a module or named value into this file so the code can use it.
import { Provider } from 'react-redux'; // Brings a module or named value into this file so the code can use it.
import { store } from './store'; // Brings a module or named value into this file so the code can use it.
import App from './App'; // Brings a module or named value into this file so the code can use it.

test('renders learn react link', () => { // Sets the value used by the following code.
  const { getByText } = render( // Sets the value used by the following code.
    <Provider /* Shares state with child components. */ store={store} /* Sets store for this component. */>
      <App /* Creates app for this part of the page. */ />
    </Provider /* Closes provider after its child content. */>
  ); // Closes the current expression or group.

  expect(getByText(/learn/i)).toBeTruthy(); // Continues the current program step.
}); // Closes the current block and finishes the surrounding call.
