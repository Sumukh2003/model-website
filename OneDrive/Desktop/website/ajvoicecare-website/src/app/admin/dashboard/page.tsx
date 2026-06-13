import ContactsTable from "@/components/ContactsTable";

async function getContacts() {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_SITE_URL}/api/admin/contacts`,
    {
      cache: "no-store",
    },
  );

  return res.json();
}

export default async function Page() {
  const contacts = await getContacts();

  return (
    <div className="max-w-7xl mx-auto py-20">
      <h1 className="text-4xl font-bold mb-8">Contact Submissions</h1>

      <ContactsTable contacts={contacts} />
    </div>
  );
}
