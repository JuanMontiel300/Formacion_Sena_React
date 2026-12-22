import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

const countries = [
  { name: { common: 'Chile' } },
  { name: { common: 'Brazil' } },
];

const originalFetch = global.fetch;

beforeEach(() => {
  global.fetch = jest.fn().mockResolvedValue({
    ok: true,
    json: async () => countries,
  });
});

afterEach(() => {
  global.fetch = originalFetch;
});

const startBooking = async (country) => {
  await userEvent.click(screen.getByRole('button', { name: 'Comenzar' }));
  await screen.findByRole('option', { name: country });
  await userEvent.selectOptions(screen.getByRole('combobox'), country);
  await userEvent.click(screen.getByRole('button', { name: 'Continuar' }));
};

const addPassenger = async (name) => {
  await userEvent.type(screen.getByPlaceholderText('Escribe el nombre completo'), name);
  await userEvent.click(screen.getByRole('button', { name: 'Agregar Pasajero' }));
};

test('carries the destination and all passengers through to the ticket', async () => {
  render(<App />);

  await startBooking('Chile');
  await addPassenger('Juan');
  await addPassenger('Ana');
  await userEvent.click(screen.getByRole('button', { name: 'Ver mi ticket' }));

  expect(screen.getByText('Chile')).toBeInTheDocument();
  expect(screen.getByText('Juan')).toBeInTheDocument();
  expect(screen.getByText('Ana')).toBeInTheDocument();
});

test('cancelling discards the incomplete booking before a new one starts', async () => {
  render(<App />);

  await startBooking('Chile');
  await addPassenger('Juan');
  await userEvent.click(screen.getByRole('button', { name: 'Cancelar' }));

  expect(screen.getByText('¡Hoy es el día!')).toBeInTheDocument();

  await startBooking('Brazil');
  await addPassenger('Ana');
  await userEvent.click(screen.getByRole('button', { name: 'Ver mi ticket' }));

  expect(screen.getByText('Brazil')).toBeInTheDocument();
  expect(screen.getByText('Ana')).toBeInTheDocument();
  expect(screen.queryByText('Juan')).not.toBeInTheDocument();
});

test('finishing a booking clears passengers before the next booking', async () => {
  render(<App />);

  await startBooking('Chile');
  await addPassenger('Juan');
  await userEvent.click(screen.getByRole('button', { name: 'Ver mi ticket' }));
  await userEvent.click(screen.getByRole('button', { name: 'Finalizar' }));

  await waitFor(() => {
    expect(screen.getByText('¡Hoy es el día!')).toBeInTheDocument();
  });

  await startBooking('Brazil');
  expect(screen.queryByText('Juan')).not.toBeInTheDocument();
});
