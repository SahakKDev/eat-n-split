import Friend from './Friend';

export default function FriendsList({
  friends,
  onSelectFriend,
  selectedFriendId,
}) {
  return (
    <ul className='friends'>
      {friends.map((friend) => {
        return (
          <Friend
            key={friend.id}
            friend={friend}
            selectedFriendId={selectedFriendId}
            onSelect={() => onSelectFriend(friend)}
          />
        );
      })}
    </ul>
  );
}
