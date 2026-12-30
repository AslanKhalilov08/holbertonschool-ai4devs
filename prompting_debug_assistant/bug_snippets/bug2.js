function formatUserEmails(users) {
  const emails = [];

  for (let i = 0; i < users.length; i++) {
    // Bug: crashes with TypeError when user or user.profile is null/undefined
    const email = users[i].profile.email.trim().toLowerCase();
    emails.push(email);
  }

  return emails;
}

const sampleUsers = [
  { name: "Ali", profile: { email: "ALI@Example.com " } },
  { name: "Sara", profile: null },
  { name: "Murad" }
];

console.log(formatUserEmails(sampleUsers));
