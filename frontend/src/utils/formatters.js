export const formatDateNumeric = (value) => {
  if (!value) return "N/A";

  const date = new Date(value);
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();

  return `${day}-${month}-${year}`;
};

export const formatDateCompact = (value) => {
  if (!value) return "N/A";

  const date = new Date(value);
  const day = String(date.getDate()).padStart(2, "0");
  const month = date.toLocaleString("en-US", { month: "short" }).toUpperCase();
  const year = String(date.getFullYear()).slice(-2);

  return `${day}-${month}-${year}`;
};

export const formatDateLong = (value) => {
  if (!value) return "N/A";
  return new Date(value).toDateString();
};

export const formatTime12Hour = (value) => {
  if (!value) return "";

  let [hours, minutes] = value.split(":");
  hours = parseInt(hours, 10);

  const period = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12;

  return `${hours}:${minutes} ${period}`;
};

export const groupAppointmentsByDate = (appointments) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  const groups = {};

  appointments.forEach((appointment) => {
    const appointmentDate = new Date(appointment.slot?.date);
    appointmentDate.setHours(0, 0, 0, 0);

    let groupKey;
    let displayName;

    if (appointmentDate.getTime() === today.getTime()) {
      groupKey = "today";
      displayName = "Today";
    } else if (appointmentDate.getTime() === yesterday.getTime()) {
      groupKey = "yesterday";
      displayName = "Yesterday";
    } else {
      groupKey = appointmentDate.toISOString().split("T")[0]; // YYYY-MM-DD format
      displayName = formatDateNumeric(appointment.slot?.date);
    }

    if (!groups[groupKey]) {
      groups[groupKey] = {
        displayName,
        appointments: [],
        sortKey: appointmentDate.getTime(),
      };
    }

    groups[groupKey].appointments.push(appointment);
  });

  // Sort groups by date (newest first)
  return Object.values(groups).sort((a, b) => b.sortKey - a.sortKey);
};
