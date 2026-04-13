import Button from './Button';

export default function Friend({ friend, onSelect, selectedFriendId }) {
  return (
    <li className='friend'>
      <img src={`https://i.pravatar.cc/48?u=${friend.id}`} alt='avatar' />
      <h3>{friend.name}</h3>

      {friend.balance < 0 && (
        <p className='debit'>
          You owe {friend.name} {Math.abs(friend.balance)}€
        </p>
      )}

      {friend.balance > 0 && (
        <p className='credit'>
          {friend.name} owes you {friend.balance}€
        </p>
      )}

      {friend.balance === 0 && <p>You and {friend.name} are even</p>}

      <Button onClick={onSelect}>
        {selectedFriendId === friend.id ? 'Close' : 'Select'}
      </Button>
    </li>
  );
}
