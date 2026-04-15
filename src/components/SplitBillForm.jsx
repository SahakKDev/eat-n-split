import { useState } from 'react';
import Button from './Button';

function onKeyDown(evt) {
  (evt.key === 'e' || evt.key === 'E' || evt.key === '.') &&
    evt.preventDefault();
}

export default function SplitBillForm({ friend, onBillSplit }) {
  const [bill, setBill] = useState('');
  const [userExpense, setUserExpense] = useState('');
  const [payer, setPayer] = useState('user');
  let friendExpense =
    bill - userExpense || (bill !== '' || userExpense !== '' ? 0 : '');

  function changeBill(e) {
    const value = +e.target.value;

    if (userExpense) {
      setUserExpense('');
    }

    if (value >= 0) setBill(+e.target.value || '');
  }

  function changeUserExpense(e) {
    const value = +e.target.value;

    if (value <= bill && value >= 0) {
      setUserExpense(value || '');
    }
  }

  function onSumbit(e) {
    e.preventDefault();

    onBillSplit(friend.id, payer === 'user' ? friendExpense : -userExpense);
  }

  return (
    <div className='split-bill-form'>
      <h2>Split a Bill with {friend.name}</h2>

      <form>
        <label htmlFor='bill'>💰 Bill value</label>
        <input
          id='bill'
          type='text'
          value={bill}
          onKeyDown={onKeyDown}
          onChange={changeBill}
        />

        <label htmlFor='user-expense'>🧍‍♂️ Your expense</label>
        <input
          id='user-expense'
          type='text'
          onKeyDown={onKeyDown}
          value={userExpense}
          onChange={changeUserExpense}
        />

        <label htmlFor='friend-expense'>🧑🏼‍🤝‍🧑 {friend.name}'s value</label>
        <input
          id='friend-expense'
          type='text'
          value={friendExpense}
          disabled
          className='disabled'
        />

        <label htmlFor='who-pays'>🤑 Who is paying the bill</label>
        <select
          id='who-pays'
          value={payer}
          onChange={(e) => setPayer(e.target.value)}
        >
          <option value='user'>You</option>
          <option value='friend'>{friend.name}</option>
        </select>

        <Button className='align-left' type='submit' onClick={onSumbit}>
          Split bill
        </Button>
      </form>
    </div>
  );
}
