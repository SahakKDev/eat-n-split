// https://i.pravatar.cc/48?u=ID

import { useState } from 'react';
import FriendsList from './components/FritnedsList';
import AddFriend from './components/AddFriend';
import Button from './components/Button';
import SplitBillForm from './components/SplitBillForm';

const INITIAL_FRIENDS = [
  {
    id: '9eeb8d8e-6577-44a4-b3e6-ae73ab4ef6fd',
    name: 'Clark',
    imageUrl: 'https://i.pravatar.cc/48?u=9eeb8d8e-6577-44a4-b3e6-ae73ab4ef6fd',
    balance: -7,
  },
  {
    id: '3ec3c6cc-7669-43fc-98f4-f09eb0a68278',
    name: 'Sarah',
    imageUrl: 'https://i.pravatar.cc/48?u=3ec3c6cc-7669-43fc-98f4-f09eb0a68278',
    balance: 20,
  },
  {
    id: '76a9bbde-00bd-48db-9faf-a239451e8a97',
    name: 'Anthony',
    imageUrl: 'https://i.pravatar.cc/48?u=76a9bbde-00bd-48db-9faf-a239451e8a97',
    balance: 0,
  },
];

function App() {
  const [showAddFriend, setShowAddFriend] = useState(false);
  const [friends, setFriends] = useState(INITIAL_FRIENDS);
  const [selectedFriend, setSelectedFriend] = useState(null);

  function onAddFriend(name, imageUrl) {
    const id = crypto.randomUUID();
    setFriends((prev) => [
      ...prev,
      { id, name, imageUrl: `${imageUrl}${crypto.randomUUID()}`, balance: 0 },
    ]);

    setShowAddFriend(false);
  }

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

  function onBillSplit(friendId, bill) {
    setFriends((prev) => {
      const friendIndex = prev.findIndex((friend) => friend.id === friendId);

      if (friendIndex === -1) {
        return prev;
      }

      return prev.map((friend, index) => {
        if (index === friendIndex) {
          return { ...friend, balance: friend.balance + bill };
        }

        return friend;
      });
    });

    setSelectedFriend(null);
  }

  return (
    <div className='app'>
      <div className='sidebar'>
        <FriendsList
          friends={friends}
          selectedFriendId={selectedFriend?.id}
          onSelectFriend={onSelectFriend}
        />
        {showAddFriend && <AddFriend onAddFriend={onAddFriend} />}
        <Button onClick={toggleAddFriend}>
          {showAddFriend ? 'Close' : 'Add friend'}
        </Button>
      </div>

      {selectedFriend && (
        <SplitBillForm key={selectedFriend.id} friend={selectedFriend} onBillSplit={onBillSplit} />
      )}
    </div>
  );
}

export default App;
