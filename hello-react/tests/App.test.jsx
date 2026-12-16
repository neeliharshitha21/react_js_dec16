
import { render, screen } from '@testing-library/react'
import App from '../src/App'

describe('React Application Tests', () => {

  test('should display Hello World', () => {
    render(<App />)

    const heading = screen.getByText('Hello React JS!')

    expect(heading).toBeInTheDocument()
  })

  test('should display Welcome to React JS', () => {
    render(<App />)

    const heading = screen.getByText('Welcome to React JS Application')

    expect(heading).toBeInTheDocument()
  })

})
