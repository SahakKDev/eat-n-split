import Button from './Button';

export default function AddFriend() {
  return (
    <div className='add-friend-form'>
      <label>🧑🏼‍🤝‍🧑 Friend name</label>
      <input type='text' />

      <label>🌅 Image URL</label>
      <input type='text' value='https://i.pravatar.cc/48' />

      <Button>Add</Button>
    </div>
  );
}
