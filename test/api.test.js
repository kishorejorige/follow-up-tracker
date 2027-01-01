import 'dotenv/config';
import test from 'node:test';
import assert from 'node:assert/strict';

const API = 'http://localhost:4000/api/tasks';
const send = (method, path = '', body) => fetch(API + path, {
  method,
  headers: { 'Content-Type': 'application/json', 'x-api-key': process.env.API_KEY },
  body: body && JSON.stringify(body),
});

test('create, update, filter and delete a task', async () => {
  const created = await send('POST', '', { title: 'auto test' });
  assert.equal(created.status, 201);
  const { _id } = await created.json();
  try {
    const updated = await send('PUT', `/${_id}`, { completed: true });
    assert.equal((await updated.json()).completed, true);
    const list = await (await send('GET', '?completed=true')).json();
    assert.ok(list.some(t => t._id === _id));
  } finally {
    assert.equal((await send('DELETE', `/${_id}`)).status, 200);
  }
});

test('rejects a task without a title', async () => {
  assert.equal((await send('POST', '', {})).status, 400);
});

test('saves lead email and due date', async () => {
  const res = await send('POST', '', { title: 'follow up', leadEmail: 'lead@example.com', dueDate: '2027-01-04' });
  const task = await res.json();
  try {
    assert.equal(task.leadEmail, 'lead@example.com');
    assert.ok(task.dueDate?.startsWith('2027-01-04'));
  } finally {
    await send('DELETE', `/${task._id}`);
  }
});

test('rejects a request without the key', async () => {
  assert.equal((await fetch(API)).status, 401);
});
