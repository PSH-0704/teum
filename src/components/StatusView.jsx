export default function StatusView({ message, actionLabel, onAction }) {
  return (
    <div className="status" role="status">
      <p>{message}</p>
      {onAction && <button onClick={onAction}>{actionLabel}</button>}
    </div>
  )
}
