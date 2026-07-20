import { cleanup, fireEvent, render, screen } from '@testing-library/react'; import userEvent from '@testing-library/user-event'; import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'; import App from '../src/App';
const config = { apiUrl: 'https://api.example', region: 'us-east-1', userPoolId: 'us-east-1_test', userPoolClientId: 'client' };
vi.mock('../src/auth', () => ({ signIn: vi.fn(async () => ({ token: 'token' })), completePassword: vi.fn() }));
beforeEach(() => vi.restoreAllMocks());
afterEach(() => cleanup());
async function login() { render(<App config={config}/>); await userEvent.type(screen.getByLabelText('Email'), 'demo@example.com'); await userEvent.type(screen.getByLabelText('Temporary or current password'), 'Password1!'); await userEvent.click(screen.getByRole('button', { name: 'Sign in' })); }
describe('chat UI', () => {
  it('shows sign in', () => { render(<App config={config}/>); expect(screen.getByRole('heading', { name: 'Warehouse SOP Copilot' })).toBeVisible(); });
  it('sends suggestions, renders citations, and resets', async () => { vi.stubGlobal('fetch', vi.fn(async () => ({ ok: true, status: 200, json: async () => ({ answer: 'Hold it.', sessionId: 'session-1', citations: [{ sopId: 'SOP-006', title: 'Damage', sourceUri: 'SOP-006', excerpt: 'Move to hold.' }], requestId: 'r', latencyMs: 1000, abstained: false }) }))); await login(); await userEvent.click(screen.getByRole('button', { name: /inbound pallet is damaged/i })); expect(await screen.findByText('Hold it.')).toBeVisible(); expect(screen.getByText(/SOP-006/)).toBeVisible(); await userEvent.click(screen.getByRole('button', { name: /new conversation/i })); expect(screen.queryByText('Hold it.')).not.toBeInTheDocument(); });
  it('submits with Enter and shows errors', async () => { vi.stubGlobal('fetch', vi.fn(async () => ({ ok: false, status: 429 }))); await login(); const box = screen.getByLabelText('Ask an SOP question'); await userEvent.type(box, 'Test'); fireEvent.keyDown(box, { key: 'Enter' }); expect(await screen.findByRole('alert')).toHaveTextContent('busy'); });
});
