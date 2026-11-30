export default function StatusMsg({ msg }) {
  if (!msg) return null
  return (
    <div className={`font-sans text-[15px] font-medium px-4 py-3 rounded-2xl mb-5 ${
      msg.type === 'success' ? 'bg-green/10 text-green' : 'bg-danger/10 text-danger'
    }`}>
      {msg.text}
    </div>
  )
}
