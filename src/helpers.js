export const leadText = (l) =>
`📌 *Заявка #${l.id}*
👤 ${l.name}
📱 ${l.phone}
💬 ${l.message}
⏱ ${l.created_at}
📦 Статус: *${l.status.toUpperCase()}*`;