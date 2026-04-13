import Button from "./Button";

export default function SplitBillForm({ friend }) {
  return (
    <div className='split-bill-form'>
      <h2>Split a Bill with {friend.name}</h2>

      <form>
        <label htmlFor='bill'>💰 Bill value</label>
        <input id='bill' type='number' />

        <label htmlFor='user-expense'>🧍‍♂️ Your expense</label>
        <input id='user-expense' type='number' />

        <label htmlFor='friend-expense'>🧑🏼‍🤝‍🧑 {friend.name}'s value</label>
        <input id='friend-expense' type='number' />

        <label htmlFor='who-pays'>🤑 Who is paying the bill</label>
        <select id='who-pays'>
          <option value='user'>You</option>
          <option value='friend'>{friend.name}</option>
        </select>

        <Button className='align-left'>Split bill</Button>
      </form>
    </div>
  );
}
