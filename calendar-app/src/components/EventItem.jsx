function EventItem({ event, conflict }) {
  return (
    <div className={`event-chip ${conflict ? "conflict" : ""}`}>
      <strong>{event.title}</strong>
      <span>{event.time}</span>
    </div>
  );
}

export default EventItem;
