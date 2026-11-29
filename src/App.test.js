import { render, screen, fireEvent, within } from '@testing-library/react';
import App from './App';

beforeAll(() => {
  window.scrollTo = jest.fn();
  Element.prototype.scrollIntoView = jest.fn();
  window.IntersectionObserver = class {
    observe() {}
    disconnect() {}
  };
});

test('renders the navigation and switches language', () => {
  render(<App />);
  const nav = screen.getByRole('navigation', { name: 'Main' });
  expect(within(nav).getByRole('link', { name: 'shop' })).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Switch to Japanese' }));
  expect(within(screen.getByRole('navigation', { name: 'メイン' })).getByRole('link', { name: 'ショップ' })).toBeInTheDocument();
});

test('home page shows the new sections', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1, name: /Pixels/ })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Philips now' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /SkillSpark/ })).toBeInTheDocument();
  expect(screen.queryByText('Multimedia Art Club')).not.toBeInTheDocument();
});

test('opening a project shows its case study', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: /DeFaux/ }));
  const dialog = screen.getByRole('dialog', { name: 'DeFaux' });
  expect(within(dialog).getByText('problem')).toBeInTheDocument();
});
