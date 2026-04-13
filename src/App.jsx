// https://i.pravatar.cc/48?u=ID

import { useState } from 'react';
import FriendsList from './components/FritnedsList';
import AddFriend from './components/AddFriend';
import Button from './components/Button';
import SplitBillForm from './components/SplitBillForm';

const INITIAL_FRIENDS = [
  {
    id: crypto.randomUUID(),
    name: 'Clark',
    balance: -7,
  },
  {
    id: crypto.randomUUID(),
    name: 'Sarah',
    balance: 20,
  },
  {
    id: crypto.randomUUID(),
    name: 'Anthony',
    balance: 0,
  },
];

function App() {
  const [showAddFriend, setShowAddFriend] = useState(false);
  const [friends, setFriends] = useState(INITIAL_FRIENDS);
  const [selectedFriend, setSelectedFriend] = useState(null);

  function toggleAddFriend() {
    setShowAddFriend((prev) => !prev);
  }

  function onSelectFriend(friend) {
    setShowAddFriend(false);

    setSelectedFriend((prevSelectedFriend) => {
      if (prevSelectedFriend?.id === friend.id) {
        return null;
      }

      return friend;
    });
  }

  return (
    <div className='app'>
      <div className='sidebar'>
        <FriendsList
          friends={friends}
          selectedFriendId={selectedFriend?.id}
          onSelectFriend={onSelectFriend}
        />
        {showAddFriend && <AddFriend />}
        <Button onClick={toggleAddFriend}>
          {showAddFriend ? 'Close' : 'Add friend'}
        </Button>
      </div>

      {selectedFriend && <SplitBillForm friend={selectedFriend} />}
    </div>
  );
}

export default App;
