import { useState } from 'react';
import Button from './Button';

const imageUrl = 'https://i.pravatar.cc/48?u=';

export default function AddFriend({ onAddFriend }) {
  const [friendName, setFriendName] = useState('');

  function addFriend() {
    onAddFriend(friendName, imageUrl);
    setFriendName('');
  }

  return (
    <div className='add-friend-form'>
      <label>🧑🏼‍🤝‍🧑 Friend name</label>
      <input
        type='text'
        value={friendName}
        onChange={(e) => setFriendName(e.target.value)}
      />

      <label>🌅 Image URL</label>
      <input type='text' value={imageUrl} disabled />

      <Button disabled={!friendName.trim()} onClick={addFriend}>
        Add
      </Button>
    </div>
  );
}
