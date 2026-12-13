import '@testing-library/jest-dom/extend-expect';
import { render, fireEvent } from '@testing-library/react';

import ThemeToggle from 'components/ThemeToggle';
import { ThemeProvider } from 'context/ThemeContext';

const renderWithTheme = () => {
  return render(
    <ThemeProvider>
      <ThemeToggle />
    </ThemeProvider>,
  );
};

test('renders theme toggle button with dark mode label initially', () => {
  const { getByText } = renderWithTheme();
  
  expect(getByText('🌙 Dark')).toBeInTheDocument();
});

test('toggles to light mode when clicked', () => {
  const { getByText } = renderWithTheme();
  
  const toggleButton = getByText('🌙 Dark');
  fireEvent.click(toggleButton);
  
  expect(getByText('☀️ Light')).toBeInTheDocument();
});

test('toggles back to dark mode when clicked again', () => {
  const { getByText } = renderWithTheme();
  
  const toggleButton = getByText('🌙 Dark');
  fireEvent.click(toggleButton);
  fireEvent.click(getByText('☀️ Light'));
  
  expect(getByText('🌙 Dark')).toBeInTheDocument();
});

test('has correct aria-label for accessibility', () => {
  const { getByLabelText } = renderWithTheme();
  
  expect(getByLabelText('Switch to dark mode')).toBeInTheDocument();
});