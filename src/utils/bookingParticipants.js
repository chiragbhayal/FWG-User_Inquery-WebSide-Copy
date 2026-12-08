export function createParticipantDrafts() {
  return Array.from({ length: 4 }, () => ({ name: '', phone: '', email: '', usePrimaryContact: false }));
}

export function getBookingParticipants(drafts, people) {
  const primary = drafts[0];
  return drafts.slice(0, people).map((participant, index) => {
    const contact = index > 0 && participant.usePrimaryContact ? primary : participant;
    return {
      person: index + 1,
      name: participant.name.trim(),
      phone: contact.phone.replace(/\D/g, '').slice(-10),
      email: contact.email.trim(),
      usePrimaryContact: index > 0 && participant.usePrimaryContact
    };
  });
}

export function validateBookingParticipants(drafts, people) {
  if (![1, 2, 4].includes(people)) return 'Please select a valid health check package.';
  const participants = getBookingParticipants(drafts, people);
  if (participants.length !== people) return `Please enter details for all ${people} people.`;
  for (const participant of participants) {
    const prefix = `Person ${participant.person}: `;
    if (participant.name.length < 2) return `${prefix}please enter the full name.`;
    if (!/^[6-9]\d{9}$/.test(participant.phone)) return `${prefix}please enter a valid 10-digit mobile number.`;
    if (!/^\S+@\S+\.\S+$/.test(participant.email)) return `${prefix}please enter a valid email address.`;
  }
  return '';
}

export function formatParticipantSummary(participants) {
  return participants.map((participant) => `Person ${participant.person}: ${participant.name}\nMobile: ${participant.phone}\nEmail: ${participant.email}`).join('\n\n');
}

export function hasPackageCapacity(booked, capacity, people) {
  return capacity - booked >= people;
}
