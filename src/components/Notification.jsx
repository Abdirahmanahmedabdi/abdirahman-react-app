function Notification({ hasNewMessage }) {

  return (
    <div>
      <h2>Inbox</h2>
      {hasNewMessage && <p>you have a new message!</p>}
    </div>

  );
}
export default Notification;