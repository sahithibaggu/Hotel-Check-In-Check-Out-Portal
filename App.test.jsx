import React from 'react' 
import { render, screen } from '@testing-library/react' 
import { BrowserRouter } from 'react-router-dom' 
import App from '../App' 
 
test('renders hotel portal title', () =
  render( 
    <BrowserRouter> 
      <App /> 
    </BrowserRouter> 
  ) 
  const titleElement = screen.getByText(/Hotel Portal/i) 
  expect(titleElement).toBeInTheDocument() 
}) 
