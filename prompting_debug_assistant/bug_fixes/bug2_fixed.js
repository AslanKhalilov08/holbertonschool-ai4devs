function formatUserEmails(users) {
  const emails = [];

  for (let i = 0; i < users.length; i++) {
    // Fixed: safely check nested properties before trimming/lowercasing
    const email = users[i]?.profile?.email;
    if (typeof email === "string" && email.trim() !== "") {
      emails.push(email.trim().toLowerCase());
    }
  }

  return emails;
}

const sampleUsers = [
  { name: "Ali", profile: { email: "ALI@Example.com " } },
  { name: "Sara", profile: null },
  { name: "Murad" }
];

console.log(formatUserEmails(sampleUsers));
