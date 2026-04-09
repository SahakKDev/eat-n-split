import Friend from './Friend';

export default function FriendsList({ friends }) {
  return (
    <ul className='friends'>
      {friends.map((friend) => {
        return <Friend key={friend.id} friend={friend} />;
      })}
    </ul>
  );
}
