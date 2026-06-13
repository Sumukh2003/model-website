type Contact = {
  id: number;
  name: string;
  email: string;
  phone: string;
  message: string;
  created_at: string;
};

export default function ContactsTable({ contacts }: { contacts: Contact[] }) {
  return (
    <table className="w-full border">
      <thead>
        <tr>
          <th className="border p-3">Name</th>
          <th className="border p-3">Email</th>
          <th className="border p-3">Phone</th>
          <th className="border p-3">Message</th>
          <th className="border p-3">Submission time</th>
        </tr>
      </thead>

      <tbody>
        {contacts.map((contact) => (
          <tr key={contact.id}>
            <td className="border p-3">{contact.name}</td>

            <td className="border p-3">{contact.email}</td>

            <td className="border p-3">{contact.phone}</td>

            <td className="border p-3">{contact.message}</td>

            <td className="border p-3">
              {new Date(contact.created_at).toLocaleString("en-IN", {
                day: "2-digit",
                month: "short",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
                hour12: true,
              })}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
