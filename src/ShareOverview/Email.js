import { formatDate, toEpochMs, toZonedDateTime } from "../utils/date";

const getDifferenceText = (share, deposits, to) => {
  const now = Temporal.Now.plainDateISO();
  const lastDecember = Temporal.PlainDate.from({
    year: now.year - 1,
    month: 12,
    day: 1,
  }).toZonedDateTime(Temporal.Now.timeZoneId());
  const validDeposits = deposits
    .filter(deposit => !(deposit.ignore || deposit.is_security))
    .filter(
      deposit =>
        Temporal.ZonedDateTime.compare(
          toZonedDateTime(deposit.timestamp),
          lastDecember
        ) > 0
    );
  const payments = validDeposits
    .sort((a, b) => toEpochMs(a.timestamp) - toEpochMs(b.timestamp))
    .map((deposit, index) => {
      return `${index + 1}) ${formatDate(deposit.timestamp)} - ${deposit.amount} Euro`;
    })
    .join("\n\n");

  const totalDeposits = validDeposits.reduce(
    (total, deposit) => total + deposit.amount,
    0
  );

  const months = [
    "Januar",
    "Februar",
    "März",
    "April",
    "Mai",
    "Juni",
    "Juli",
    "August",
    "September",
    "Oktober",
    "November",
    "Dezember"
  ];

  const thisMonth = now.month - 1;
  const thisYear = now.year;

  const body = window.encodeURIComponent(`Hallo,
        
Ich bin bei der Solawi für die Kontoverwaltung zuständig.

Leider gibt es noch Unstimmigkeiten mit deinem Beitrag.

Wir haben bisher von dir im Wirtschaftsjahr ${thisYear} bekommen: 

${payments}

Damit hast du bei uns einen Zahlungseingang von ${totalDeposits} Euro.

Bitte überweise deshalb im ${months[thisMonth]} einmalig ${-1 *
    share.difference_today} Euro.
Bitte richte ab ${months[(thisMonth + 1) % 12]} einen Dauerauftrag ein.

Vielen lieben Dank!
        `);
  const subject = window.encodeURIComponent("Solawi - Unstimmigkeiten");
  return `mailto:${to.join(",")}?subject=${subject}&body=${body}`;
};

const getMissingText = (share, to) => {
  const body = window.encodeURIComponent(`Hallo!

Ich bin bei der Solawi für die Kontoverwaltung zuständig.

Dein aktueller Monatsbeitrag fehlt noch.
Es wäre toll, wenn du einen Dauerauftrag einrichten könntest,
sodass das Geld um den 26. des Vormonats eingeht. 
Falls das nicht geht, überweise bitte immer um den 26. des Vormonats, 
sodass das Geld rechtzeitig da ist.

Das ist wichtig, sonst ist deine Überweisung noch nicht im System sichtbar,
weil wir oft mit den Umsätzen vom 29. des Monats arbeiten
 (das ist ja das Datum, zu dem der Beitrag eingegangen sein soll).

Danke dir!
        `);
  const subject = window.encodeURIComponent("Solawi - Fehlender Beitrag");
  return `mailto:${to.join(",")}?subject=${subject}&body=${body}`;
};

export { getDifferenceText, getMissingText };
