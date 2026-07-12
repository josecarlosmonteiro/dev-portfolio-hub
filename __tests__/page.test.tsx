import Home from '@/app/page';
import '@testing-library/jest-dom';
import { render } from '@testing-library/react';

test('renders hello world', () => {
  const result = render(<Home />);
  expect(result.getByText(/hello/i)).toBeInTheDocument();
});