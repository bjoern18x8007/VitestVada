// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders VitestVada title', () => {
    render(<App />);
    const titleElement = screen.getByText(/VitestVada/i);
    expect(titleElement).toBeInTheDocument();
});
