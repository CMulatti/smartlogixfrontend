
export default function Badge({ status }) {
  return <span className={`sl-badge sl-badge-${status}`}>{status}</span>
}
